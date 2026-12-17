import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { createIntake } from './intake.mjs';

const models = [
  { slug:'pilot-15', name:'1551 Pilot', length:'15.00 m bare hull', revision:'P15 review test', category:'Pilot boats' },
  { slug:'1771', name:'1771', length:'7.10 m overall', category:'Tenders & chase' },
  { slug:'fish-35', name:'5353 Fisher', length:'10.60 m concept length', category:'Sportfishing' },
  { slug:'electric-foil', name:'1331 Foil', category:'Research', research:true },
  { slug:'et26', name:'2662 Electric Tug', category:'Electric towage' },
];
const path = '/models/pilot-15/request';
const staffPassword = 'test-only-review-password';
const auth = 'Basic ' + Buffer.from('staff:'+staffPassword).toString('base64');

async function withApp(options) {
  const handler = createIntake(options);
  const server = createServer(async (req,res) => {
    try {
      if (!await handler(req,res,new URL(req.url,'http://localhost'))) res.writeHead(404).end('Unmatched');
    } catch (error) {
      res.writeHead(500).end(String(error));
    }
  });
  await new Promise((success,fail)=>{
    server.once('error',fail);
    server.listen(0,'127.0.0.1',success);
  });
  const base = 'http://127.0.0.1:'+server.address().port;
  return {
    fetch:(endpoint, options)=>fetch(base+endpoint,options),
    close:async()=> {
      await new Promise((success,fail)=>server.close(error=>error?fail(error):success()));
      handler.close();
    },
  };
}

async function start(t, options={}) {
  const app = await withApp({models, staffPassword,...options});
  t.after(()=>app.close());
  return app;
}

async function token(app, endpoint=path) {
  const page = await app.fetch(endpoint);
  assert.equal(page.status,200);
  const html = await page.text();
  const match = /name="request_key" value="([^"]+)"/u.exec(html);
  assert.ok(match, 'Server-rendered form exposes a signed request key.');
  return [match[1],html];
}
function payload(request_key, overrides={}) {
  return new URLSearchParams({request_key,name:'Preview Tester',email:'lab@example.invalid',organisation:'Nexus Preview',market:'Australia',mission:'Harbour pilotage',consent:'yes',...overrides});
}
function reference(html) {
  return /NM-[A-F0-9]{14}/u.exec(html)?.[0];
}
async function post(app, key, overrides, opts) {
  return app.fetch(path,{method:'POST',body:payload(key,overrides), ...opts});
}

test('buyer flow persists exactly one non-binding enquiry and renders a private receipt', async t => {
  const app = await start(t);
  const [k,html] = await token(app);
  assert.match(html,/1551 Pilot/);
  assert.match(html,/Pilotage duty and operating waters/);
  assert.match(html,/no email, quote, reservation or order is sent/);
  const first = await post(app,k);
  const firstHtml = await first.text();
  assert.equal(first.status,201);
  const ref = reference(firstHtml);
  assert.ok(ref);
  assert.doesNotMatch(firstHtml,/lab@example\.invalid|Preview Tester/);
  assert.match(firstHtml,/No email was sent and this is not a quote, reservation or order/);
  const repeat = await post(app,k);
  assert.equal(repeat.status,200);
  assert.equal(reference(await repeat.text()),ref);
  const changed = await post(app,k,{mission:'Altered intent'});
  assert.equal(changed.status,409);
  assert.doesNotMatch(await changed.text(),/Altered intent/);
  const queue = await app.fetch('/staff',{headers:{Authorization:auth}});
  const queueHtml = await queue.text();
  assert.equal(queue.status,200);
  assert.match(queueHtml,/1 enquiry received/);
  assert.match(queueHtml,new RegExp(ref));
  assert.match(queueHtml,/lab@example\.invalid/);
  assert.match(queueHtml,/P15 review test/);
});

test('validation, category-specific fields and non-enquireable studies',async t=>{
  const app = await start(t);
  const [k] = await token(app);
  const invalid = await post(app,k,{email:'invalid',consent:'',mission:'',market:''});
  assert.equal(invalid.status,422);
  const html = await invalid.text();
  assert.match(html,/valid email|consent before submitting/);
  assert.doesNotMatch(html,/NM-[A-F0-9]{14}/);
  const [,tender] = await token(app,'/models/1771/request');
  assert.match(tender,/Tender mission and host vessel/);
  const [,fishing] = await token(app,'/models/fish-35/request');
  assert.match(fishing,/Fishing or day-boat use/);
  for(const slug of ['electric-foil','et26','no-model']) {
    assert.equal((await app.fetch('/models/'+slug+'/request')).status,404);
    assert.equal((await app.fetch('/models/'+slug+'/request',{method:'POST',body:payload(k)})).status,404);
  }
  assert.equal((await post(app, 'malformed')).status,403);
  const [differentModel] = await token(app,'/models/1771/request');
  assert.equal((await post(app,differentModel)).status,403);
  assert.equal((await post(app,k, {}, {headers:{'Sec-Fetch-Site':'cross-site'}})).status,403);
  assert.equal((await app.fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status,415);
  assert.equal((await post(app,k,{mission:'x'.repeat(15_000)})).status,413);
  assert.match(await (await app.fetch('/staff',{headers:{Authorization:auth}})).text(),/No enquiries yet/);
});

test('staff queue denies missing access, never shows results without configuration, and escapes submitted text',async t=>{
  const app = await start(t);
  const [k] = await token(app);
  assert.equal((await post(app,k,{mission:'<marine-note> & structure'})).status,201);
  const anonymous = await app.fetch('/staff');
  assert.equal(anonymous.status,401);
  assert.match(anonymous.headers.get('cache-control'),/no-store/);
  assert.doesNotMatch(await anonymous.text(),/marine-note|example\.invalid/);
  const wrong = await app.fetch('/staff',{headers:{Authorization:'Basic '+Buffer.from('staff:incorrect').toString('base64')}});
  assert.equal(wrong.status,401);
  const admin = await app.fetch('/staff',{headers:{Authorization:auth}});
  const adminHtml = await admin.text();
  assert.doesNotMatch(adminHtml,/<marine-note>/);
  assert.match(adminHtml,/&lt;marine-note&gt; &amp; structure/);
  const disabled = await start(t,{staffPassword:''});
  assert.equal((await disabled.fetch('/staff',{headers:{Authorization:auth}})).status,503);
});

test('SQLite file preserves the saved enquiry and duplicate token across preview restart', async t=>{
  const dir = await mkdtemp(join(tmpdir(),'nexus-intake-test-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const options = {models,staffPassword,dbPath:join(dir,'enquiries.sqlite')};
  const original = await withApp(options);
  let ref,k;
  try {
    [k] = await token(original);
    const r = await post(original,k);
    assert.equal(r.status,201);
    ref = reference(await r.text());
  } finally { await original.close(); }
  const restarted = await withApp(options);
  try {
    const retry = await post(restarted,k);
    assert.equal(retry.status,200);
    assert.equal(reference(await retry.text()),ref);
    const staff = await restarted.fetch('/staff',{headers:{Authorization:auth}});
    const html = await staff.text();
    assert.match(html,/1 enquiry received/);
    assert.match(html,new RegExp(ref));
  } finally { await restarted.close(); }
});

test('an already-open enquiry cannot silently move to a superseding vessel revision', async t=>{
  const dir = await mkdtemp(join(tmpdir(),'nexus-intake-revision-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const options = {models,staffPassword,dbPath:join(dir,'enquiries.sqlite')};
  const original = await withApp(options);
  let k;
  try { [k] = await token(original); } finally { await original.close(); }
  const updated = await withApp({...options,models:models.map(model=>model.slug==='pilot-15' ? {...model,revision:'Superseding controlled revision'} : model)});
  try {
    const stale = await post(updated,k);
    assert.equal(stale.status,403);
    assert.match(await stale.text(),/current vessel revision/);
    const staff = await updated.fetch('/staff',{headers:{Authorization:auth}});
    assert.match(await staff.text(),/No enquiries yet/);
  } finally { await updated.close(); }
});
