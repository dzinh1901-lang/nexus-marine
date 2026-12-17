import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {makeServer} from './server.mjs';
import {models,categories} from './fleet.mjs';

test('shared catalogue size codes never merge vessel identities or misroute an enquiry',async t=>{
 const tmp=await mkdtemp(join(tmpdir(),'nexus-catalogue-identity-'));
 const file=join(tmp,'queue.sqlite');
 const password='fixture-password-not-for-preview';
 const server=await makeServer({dbPath:file,staffPassword:password});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 t.after(async()=>{await new Promise(r=>server.close(r));await rm(tmp,{recursive:true,force:true});});
 const get=(path,options)=>fetch('http://127.0.0.1:'+server.address().port+path,options);
 const page=async path=>{const r=await get(path);assert.equal(r.status,200,path);return r.text()};
 const index=await page('/catalogue');
 const known=[
  ['8383',['sf38','p38']],['4444',['sf44','p44']],['2424',['cb42','response-42','cabin-42-wac','cabin-42-fc']],
  ['1771',['1771','1771-carbon']],['1331',['pilot-13','electric-foil']]
 ];
 const expected=new Map();
 for(const [code,slugs] of known){
  const finder=await page('/vessels?q='+code);
  // The Finder's default inventory does not include research; use its dedicated category.
  const researchFinder=slugs.includes('electric-foil')?await page('/vessels/research?q='+code):'';
  for(let i=0;i<slugs.length;i+=3){
   const group=slugs.slice(i,i+3);
   const compare=await page('/compare?'+group.map(s=>'m='+s).join('&'));
   for(const s of group)assert.ok(compare.includes(models.find(m=>m.slug===s).name));
  }
  for(const slug of slugs){
   const m=models.find(x=>x.slug===slug);
   assert.ok((m.research?researchFinder:finder).includes(m.name),slug);
   const category=categories.find(c=>c.key===m.category);
   const position=models.filter(x=>x.category===m.category).findIndex(x=>x.slug===slug)+1;
   assert.ok(index.includes(m.name),slug);
   assert.ok((await page('/catalogue/'+category.key+'/'+position)).includes(m.name),slug);
   if(m.research){
    const h=await page('/research/'+slug);
    assert.doesNotMatch(h,/Register interest/);
    assert.equal((await get('/models/'+slug+'/request')).status,404);
    continue;
   }
   const h=await page('/models/'+slug+'/request');
   const key=h.match(/name="request_key" value="([^"]+)"/)?.[1];assert.ok(key,slug);
   const body=new URLSearchParams({request_key:key,name:'Synthetic '+slug,email:slug+'@example.test',market:'Test market',mission:'Synthetic identity check only',consent:'yes'});
   const r=await get('/models/'+slug+'/request',{method:'POST',body});assert.ok(r.ok,slug);
   const ref=(await r.text()).match(/NM-[A-F0-9]{14}/)?.[0];assert.ok(ref,slug);
   assert.ok(!expected.has(ref),slug);expected.set(ref,m);
  }
 }
 const queue=await (await get('/staff',{headers:{Authorization:'Basic '+Buffer.from('staff:'+password).toString('base64')}})).text();
 const db=new DatabaseSync(file,{readOnly:true});
 try{
  const records=db.prepare('SELECT reference,model_slug,model_name,model_revision,status FROM vessel_enquiries').all();
  assert.equal(records.length,expected.size);
  for(const row of records){
   const wanted=expected.get(row.reference);
   assert.equal(row.model_slug,wanted.slug);assert.equal(row.model_name,wanted.name);
   const rev=[wanted.revision,wanted.sourceRevision,wanted.catalogueRevision].find(v=>typeof v==='string'&&v.trim())||'R04 concept catalogue / R02 naming';
   assert.equal(row.model_revision,rev);assert.equal(row.status,'received');
   assert.ok(queue.includes(row.reference)&&queue.includes(row.model_name));
  }
 }finally{db.close()}
});
