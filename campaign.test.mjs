import test from 'node:test';
import assert from 'node:assert/strict';
import {makeServer} from './server.mjs';
test('campaign integrates with model and enquiry, and film is same-origin and seekable',async t=>{
 const s=await makeServer({dbPath:':memory:'});await new Promise(r=>s.listen(0,'127.0.0.1',r));t.after(()=>new Promise(r=>s.close(r)));
 const get=(route,init)=>fetch('http://127.0.0.1:'+s.address().port+route,init);
 const h=await (await get('/stories/the-pilot-run')).text();
 for(const id of ['approach','alongside','detail','film','vessel','gallery'])assert.match(h,new RegExp('id="'+id+'"'));
 assert.match(h,/href="\/models\/pilot-15\/request"/);
 assert.match(h,/preload="none"/);
 assert.doesNotMatch(h,/autoplay/);
 assert.match(h,/kind="captions"/);
 assert.match(await (await get('/')).text(),/\/stories\/the-pilot-run/);
 assert.match(await (await get('/models/pilot-15')).text(),/\/stories\/the-pilot-run/);
 const movie=await get('/media/pilot-story-film.webm',{headers:{Range:'bytes=0-15'}});
 assert.equal(movie.status,206);assert.match(movie.headers.get('content-range'),/^bytes 0-15\//);assert.equal((await movie.arrayBuffer()).byteLength,16);
 assert.equal((await get('/media/pilot-story-film.vtt')).status,200);
 assert.equal((await get('/models/pilot-15/request')).status,200);
});
