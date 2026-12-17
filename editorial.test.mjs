import test from 'node:test';
import assert from 'node:assert/strict';
import { makeServer } from './server.mjs';

test('Meridian-style home links to review routes and only loads local, resolvable visual assets', async t => {
 const app=await makeServer({dbPath:':memory:'});
 await new Promise((resolve,reject)=>{app.once('error',reject);app.listen(0,'127.0.0.1',resolve)});
 t.after(()=>new Promise(resolve=>app.close(resolve)));
 const base='http://127.0.0.1:'+app.address().port;
 async function page(path) {
  const r=await fetch(base+path);
  assert.equal(r.status,200,path);
  assert.match(r.headers.get('x-robots-tag'),/noindex/);
  return r.text();
 }
 const done=new Set();
 for(const path of ['/','/vessels','/catalogue','/models/1771','/models/1771-carbon','/models/pilot-15','/stories/the-pilot-run']){
  const html=await page(path);
  assert.match(html,/<html lang="en">/);
  assert.match(html,/href="#main"/);
  for(const [,asset] of html.matchAll(/\b(?:href|src|srcset|poster)="(\/(?:media\/[^"\s]+|[^"/\s]+\.(?:css|js)))"/g)){
   if(done.has(asset))continue;
   done.add(asset);
   const r=await fetch(base+asset);
   assert.equal(r.status,200,path+' '+asset);
   assert.match(r.headers.get('content-type'),/^(image|video|font|text\/css|text\/javascript|text\/vtt)/);
   assert.ok((await r.arrayBuffer()).byteLength>0,asset);
  }
 }
 assert.ok(done.has('/catalogue-editorial.css'));
 assert.ok(done.has('/media/tender-carbon-quarter.webp'));
 assert.ok(done.has('/media/tender-1771-quarter.webp'));
 const home=await page('/');
 for(const path of ['/vessels','/catalogue','/models/1771-carbon','/models/1771','/models/pilot-15','/build-and-delivery']) assert.ok(home.includes('href="'+path+'"'),path);
 assert.doesNotMatch(home,/https?:\/\/(?:www\.)?meridianyachtatelier\./i,'The Nexus page does not hotlink the source brand.');
});
