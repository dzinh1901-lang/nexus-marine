import test from 'node:test';
import assert from 'node:assert/strict';
import {makeServer} from './server.mjs';
import {models} from './fleet.mjs';

async function fixture(t, options={}){
 const server=await makeServer({dbPath:':memory:',...options});
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 const base='http://127.0.0.1:'+server.address().port;
 return (route,init)=>fetch(base+route,init);
}

test('standalone private fleet: entry, all model pages, named comparison and research',async t=>{
 const get=await fixture(t);
 let r=await get('/');
 assert.equal(r.status,200);
 assert.match(r.headers.get('x-robots-tag'),/noindex/);
 const h=await r.text();
 assert.match(h,/1551 Pilot/);assert.match(h,/5353 Fisher/);assert.match(h,/\/catalogue/);
 for(const path of ['/vessels','/catalogue','/compare','/research/electric-foil','/support','/build-and-delivery','/privacy','/accessibility','/resources']){
  r=await get(path);assert.equal(r.status,200,path);
 }
 const commercial=models.filter(m=>!m.research);
 assert.equal(commercial.length,20);
 assert.equal(new Set(commercial.map(m=>m.slug)).size,20);
 for(const {slug,name} of commercial){
  r=await get('/models/'+slug);
  assert.equal(r.status,200,slug);
  assert.ok((await r.text()).includes(name.replaceAll('&','&amp;')),slug);
 }
 r=await get('/models/et26/request');assert.equal(r.status,404);
 r=await get('/models/electric-foil/request');assert.equal(r.status,404);
 r=await get('/not-a-real-model');assert.equal(r.status,404);
 r=await get('/media/pilot-15.svg');assert.equal(r.status,200);
 assert.match(r.headers.get('content-type'),/image\/svg\+xml/);
});

test('model page to request to durable reference and authenticated staff queue via assembled app',async t=>{
 const pass='test-only-strong-password';
 const get=await fixture(t,{staffPassword:pass});
 const model=await get('/models/pilot-15');
 assert.match(await model.text(),/\/models\/pilot-15\/request/);
 const form=await (await get('/models/pilot-15/request')).text();
 const token=form.match(/name="request_key" value="([^"]+)"/)?.[1];
 assert.ok(token);
 const body=new URLSearchParams({request_key:token,name:'Sample Buyer',email:'qa@example.test',market:'Review market',mission:'Test pilotage brief',consent:'yes'});
 const make=()=>get('/models/pilot-15/request',{method:'POST',body});
 const reference=/NM-[A-F0-9]{14}/;
 let result=await make();assert.ok(result.ok);
 const ref=(await result.text()).match(reference)?.[0];assert.ok(ref);
 result=await make();assert.ok(result.ok);
 assert.equal((await result.text()).match(reference)?.[0],ref);
 const denied=await get('/staff');assert.equal(denied.status,401);assert.doesNotMatch(await denied.text(),reference);
 const queue=await get('/staff',{headers:{Authorization:'Basic '+Buffer.from('staff:'+pass).toString('base64')}});
 assert.equal(queue.status,200);const listing=await queue.text();
 assert.equal(listing.split(ref).length-1,1);
 assert.match(listing,/Sample Buyer/);
});
