import test from 'node:test';
import assert from 'node:assert/strict';
import {makeServer} from './server.mjs';
import {navigation} from './public-navigation.mjs';
import {home,wrap} from './shell.mjs';

test('R06 source-port modal navigation has a progressive fallback, disclosure, current route and only Nexus destinations',()=>{
 const h=navigation({path:'/models/pilot-15'});
 assert.match(h,/<dialog id="public-menu"/);assert.match(h,/aria-controls="public-menu" aria-haspopup="dialog" hidden/);
 assert.match(h,/<details class="mobile-nav">/);assert.match(h,/aria-controls="menu-fleet-links"/);
 assert.match(h,/href="\/vessels" aria-current="page"/);assert.doesNotMatch(h,/href="[^\"]*(portal|meridianyachtatelier)/i);
 assert.match(wrap(home.title,home.html),/id="main" tabindex="-1"/);
});
test('R06 hero, operating sections and contact preserve separate pathways and review claims',()=>{
 const h=wrap(home.title,home.html,'/');
 assert.match(h,/is-cinematic/);assert.match(h,/class="hero-veil" aria-hidden="true"/);
 assert.match(h,/href="\/models\/pilot-15">Discover 1551 Pilot/);assert.match(h,/href="#fleet-selection"/);
 assert.match(h,/id="operations"/);assert.match(h,/id="operating-perspective"/);assert.match(h,/href="\/support">Customer support/);assert.match(h,/id="build-process"/);
 assert.match(h,/href="\/research\/tx18m-hf"/);assert.match(h,/Concept review only/);
});
test('R06 public route and indexing boundary rejects Meridian endpoints and TX18 intake',async t=>{
 const server=await makeServer({dbPath:':memory:'});
 await new Promise((r,j)=>{server.once('error',j);server.listen(0,'127.0.0.1',r)});
 t.after(()=>new Promise(r=>server.close(r)));const base='http://127.0.0.1:'+server.address().port;
 for(const route of ['/portal','/api','/api/trpc','/api/auth/google','/api/cinematic/callback/provider','/research/tx18m-hf/request','/models/tx18m-hf/request']){
  const r=await fetch(base+route);assert.equal(r.status,404,route);assert.match(r.headers.get('x-robots-tag'),/noindex/);
 }
 const r=await fetch(base+'/robots.txt');assert.match(await r.text(),/Disallow: \//);
 const p=await fetch(base+'/vessels/research');assert.equal(p.status,200);assert.match(await p.text(),/TX18M HF/);
});
