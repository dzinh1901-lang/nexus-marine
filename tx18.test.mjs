import test from 'node:test';
import assert from 'node:assert/strict';
import {makeServer} from './server.mjs';

test('TX18M HF R04 stays distinct from 1331 Foil, with design confirmation but no commercial intake', async t=>{
 const app=await makeServer({dbPath:':memory:'});
 await new Promise((good,bad)=>{app.once('error',bad);app.listen(0,'127.0.0.1',good)});
 t.after(()=>new Promise(r=>app.close(r)));
 const get=async(path,opts)=>fetch('http://127.0.0.1:'+app.address().port+path,opts);
 for(const route of ['/','/vessels?q=TX18M','/vessels/research','/catalogue','/catalogue/research/2','/compare?m=tx18m-hf&m=electric-foil']){
  const r=await get(route); assert.equal(r.status,200,route);
  assert.match(await r.text(),/href="\/research\/tx18m-hf"/,route);
 }
 const r=await get('/research/tx18m-hf');assert.equal(r.status,200);
 assert.match(r.headers.get('x-robots-tag'),/noindex/);
 const h=await r.text();
 for(const val of [/R04 exterior concept confirmed/,/18\.00 m nominal overall/,/5\.00 m nominal model envelope/,/18 passenger seats \+ 2 crew/,/not engineering or production approval/])assert.match(h,val);
 assert.doesNotMatch(h,/\/tx18m-hf\/request|Fleet Catalogue R04 pp\./);
 for(const view of ['side','plan','quarter']){
  const u='/media/tx18m-hf-r04-'+view+'.webp';
  assert.ok(h.includes(u),u);
  const img=await get(u);
  assert.equal(img.status,200,u);assert.equal(img.headers.get('content-type'),'image/webp');
 }
 for (const method of ['GET','POST'])for(const prefix of ['models','research']){
  const x=await get('/'+prefix+'/tx18m-hf/request',{method});
  assert.ok([404,405].includes(x.status),prefix+' '+method);
 }
 const twin=await (await get('/research/electric-foil')).text();
 assert.match(twin,/12\.80 m study envelope/);
 assert.doesNotMatch(twin.split('id="specifications"')[1].split('</table>')[0],/18\.00 m nominal overall/);
});
