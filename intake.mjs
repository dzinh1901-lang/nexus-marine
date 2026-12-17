import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ENTITY = Object.freeze({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'});
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ENTITY[c]);
const MAX_FORM = 14_000;
const MAX_FORM_AGE = 48 * 60 * 60 * 1000;
const NO_INTAKE = new Set(['electric-foil', 'et26']);
const CONSENT_REV = 'NM-R01-ENQUIRY-01';
const consentCopy = 'I agree that Nexus Marine can use these details to assess this enquiry.';
const routeFor = model => '/models/' + encodeURIComponent(model.slug) + '/request';
const withoutControls = value => !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/u.test(value);
const stableEqual = (a, b) => timingSafeEqual(createHash('sha256').update(String(a)).digest(), createHash('sha256').update(String(b)).digest());
const createRef = () => 'NM-' + randomBytes(7).toString('hex').toUpperCase();

function versionOf(model) {
  return [model.revision, model.sourceRevision, model.catalogueRevision].find(value => typeof value === 'string' && value.trim().length > 0) || 'R04 concept catalogue / R02 naming';
}

function namesFor(model) {
  const category = [model.category, model.slug].join(' ').toLowerCase();
  if (/tender|chase/.test(category)) return [
    'Tender mission and host vessel / berth',
    'Example: ship-to-shore guest transfers; shore berthed or carried. Include indicative garage or lift limits only if already known.',
  ];
  if (/pilot/.test(category)) return [
    'Pilotage duty and operating waters',
    'Example: harbour or coastal approach; transfer-side requirement, exposure and expected duty cycle.',
  ];
  if (/fish/.test(category)) return [
    'Fishing or day-boat use and waters',
    'Example: offshore day fishing; typical gear, regional waters, and marina berth or road-transfer requirement.',
  ];
  return [
    'Intended use and operating conditions',
    'Example: harbour service; operating waters, landing or boarding needs and typical payload.',
  ];
}

function noHeaders() {
  return {
    'Cache-Control': 'private, no-store, max-age=0',
    'Content-Type': 'text/html; charset=utf-8',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options':'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
  };
}

function parseCredentials(header) {
  if (typeof header !== 'string' || header.length > 2_048 || !/^Basic [A-Za-z0-9+/]+={0,2}$/i.test(header)) return null;
  const value = Buffer.from(header.slice(6), 'base64').toString('utf8');
  const split = value.indexOf(':');
  return split < 0 ? null : [value.slice(0, split), value.slice(split + 1)];
}

async function readForm(req) {
  const type = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (type !== 'application/x-www-form-urlencoded') throw { status:415, message:'This form accepts standard text fields only.' };
  if (Number(req.headers['content-length'] || 0) > MAX_FORM) throw { status:413, message:'The enquiry is too long. Return to the form and shorten the brief.' };
  // Do not destroy the connection mid-response when a chunked body exceeds
  // the limit. Stop storing bytes at the limit; the connection is closed by response.
  return new Promise((accept, reject) => {
    const chunks = [];
    let size = 0;
    let limited = false;
    req.on('data', chunk => {
      if (limited) return;
      size += chunk.length;
      if (size > MAX_FORM) {
        limited = true;
        reject({ status:413, message:'The enquiry is too long. Return to the form and shorten the brief.' });
      } else chunks.push(chunk);
    });
    req.on('end', () => {
      if (!limited) accept(new URLSearchParams(Buffer.concat(chunks).toString('utf8')));
    });
    req.on('error', reject);
    req.on('aborted', () => reject(new Error('Request interrupted')));
  });
}

function formData(params) {
  const expected = ['name','email','organisation','market','mission','consent'];
  const values = Object.fromEntries(expected.map(key => [key,(params.get(key)||'').trim()]));
  const errors = [];
  const limits = { name:100, email:254, organisation:150, market:100, mission:2000, consent:3 };
  for (const key of expected) {
    if (params.getAll(key).length > 1 || !withoutControls(values[key]) || values[key].includes('\uFFFD') || values[key].length > limits[key]) {
      errors.push('One or more form fields is invalid or too long.');
      break;
    }
  }
  if (!values.name) errors.push('Enter your name.');
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(values.email)) errors.push('Enter a valid email address.');
  if (!values.market) errors.push('Enter your operating market or planned region.');
  if (!values.mission) errors.push('Describe the intended use in a few words.');
  if (values.consent !== 'yes') errors.push('Confirm consent before submitting the enquiry.');
  return { values, errors };
}

function page(model, body) {
  return '<section class="section"><div class="shell"><p class="kicker">Private review · Interest only</p>'
    + '<h1>' + esc(model.name) + '</h1>' + body + '</div></section>';
}

function formPage(model, token, values = {}, errors = []) {
  const [missionLabel, missionHelp] = namesFor(model);
  const field = (label, key, max, extra='') => '<div class="field"><label for="' + key + '">' + label + '</label>'
    + '<input id="' + key + '" name="' + key + '" maxlength="' + max + '" value="' + esc(values[key]) + '" ' + extra + '></div>';
  const errorSummary = errors.length ? '<div class="card" role="alert"><h2>Check your enquiry</h2><ul>'
    + errors.map(item=>'<li>'+esc(item)+'</li>').join('') + '</ul></div>' : '';
  return page(model, '<p class="lead">Register interest in this vessel study. In this preview, enquiries are saved to the private staff queue; no email, quote, reservation or order is sent.</p>'
    + '<p>' + esc(model.length) + ' · ' + esc(versionOf(model)) + '</p>'
    + '<p>Use sample data when testing. Do not enter sensitive, financial or customer data.</p>'
    + errorSummary
    + '<form class="card intake-form" method="post" action="' + esc(routeFor(model)) + '">'
    + '<input type="hidden" name="request_key" value="' + esc(token) + '">'
    + '<div class="grid">'
    + field('Full name','name',100,'autocomplete="name" required')
    + field('Email','email',254,'type="email" autocomplete="email" required')
    + field('Organisation (optional)','organisation',150,'autocomplete="organization"')
    + field('Operating market / region','market',100,'required')
    + '</div><div class="field"><label for="mission">' + esc(missionLabel) + '</label>'
    + '<p id="mission-hint">' + esc(missionHelp) + '</p>'
    + '<textarea id="mission" name="mission" rows="5" maxlength="2000" aria-describedby="mission-hint" required>' + esc(values.mission) + '</textarea></div>'
    + '<p><label class="consent"><input type="checkbox" name="consent" value="yes"'
    + (values.consent === 'yes' ? ' checked' : '') + ' required> ' + consentCopy + '</label></p>'
    + '<button type="submit" class="button">Register interest</button></form>'
    + '<p><a href="/models/' + esc(encodeURIComponent(model.slug)) + '">Back to vessel</a></p>');
}

function makeStore(dbPath) {
  if (dbPath !== ':memory:') mkdirSync(dirname(resolve(dbPath)), { recursive:true, mode:0o700 });
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA busy_timeout = 4000; PRAGMA journal_mode = WAL;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS intake_meta (
      key TEXT PRIMARY KEY, value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS vessel_enquiries (
      request_key TEXT PRIMARY KEY,
      reference TEXT NOT NULL UNIQUE,
      payload_digest TEXT NOT NULL,
      model_slug TEXT NOT NULL,
      model_name TEXT NOT NULL,
      model_revision TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      organisation TEXT NOT NULL,
      market TEXT NOT NULL,
      mission TEXT NOT NULL,
      consent_version TEXT NOT NULL,
      receipt_at TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status = 'received')
    );
  `);
  db.prepare("INSERT OR IGNORE INTO intake_meta(key,value) VALUES ('form-secret',?)").run(randomBytes(32).toString('hex'));
  return db;
}

export function createIntake({ dbPath = ':memory:', staffPassword, models = [], wrap = (title, html) => '<!doctype html><html lang="en"><title>'+esc(title)+'</title><main>'+html+'</main></html>' } = {}) {
  const db = makeStore(dbPath);
  const key = Buffer.from(db.prepare("SELECT value FROM intake_meta WHERE key = 'form-secret'").get().value, 'hex');
  const writable = new Map(models.filter(model =>
    !model.research && model.canEnquire !== false && model.enquiry !== false && !NO_INTAKE.has(model.slug)
  ).map(model => [model.slug,model]));
  const staffEnabled = typeof staffPassword === 'string' && staffPassword.length >= 12;
  const getExisting = db.prepare('SELECT reference, payload_digest FROM vessel_enquiries WHERE request_key = ?');
  const save = db.prepare(`INSERT OR IGNORE INTO vessel_enquiries
    (request_key,reference,payload_digest,model_slug,model_name,model_revision,name,email,organisation,market,mission,consent_version,receipt_at,status)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'received')`);
  const list = db.prepare(`SELECT reference, model_slug, model_name, model_revision, name, email, organisation, market, mission, consent_version, receipt_at, status
    FROM vessel_enquiries ORDER BY receipt_at DESC, rowid DESC LIMIT 100`);
  const count = db.prepare('SELECT COUNT(*) AS total FROM vessel_enquiries');
  const issue = model => {
    const nonce = Date.now().toString(36) + '.' + randomBytes(16).toString('hex');
    return nonce + '.' + sign(model, nonce);
  };
  function sign(model, nonce) {
    return createHmac('sha256', key).update(JSON.stringify(['nexus-interest',model.slug,model.name,versionOf(model),nonce])).digest('hex');
  }
  function verify(model, token) {
    if (!/^[0-9a-z]{7,12}\.[a-f0-9]{32}\.[a-f0-9]{64}$/u.test(token)) return false;
    const [time, random, mac] = token.split('.');
    const age = Date.now() - Number.parseInt(time, 36);
    return age >= -1000 && age <= MAX_FORM_AGE && stableEqual(mac, sign(model,time+'.'+random));
  }
  function send(res, status, title, html, headers={}) {
    res.writeHead(status,{...noHeaders(),...headers});
    res.end(wrap(title,html));
  }
  const handler = async (req, res, suppliedUrl) => {
    const url = suppliedUrl instanceof URL ? suppliedUrl : new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    if (/^\/staff\/?$/u.test(pathname)) {
      const credentials = parseCredentials(req.headers.authorization);
      if (!staffEnabled) {
        send(res,503,'Staff queue unavailable','<section class="section"><div class="shell"><h1>Staff queue unavailable</h1><p>A staff credential has not been configured for this private review instance.</p></div></section>');
        return true;
      }
      if (!credentials || credentials[0] !== 'staff' || !stableEqual(credentials[1], staffPassword)) {
        send(res,401,'Staff sign-in required','<section class="section"><div class="shell"><h1>Staff sign-in required</h1><p>Use the private review staff credentials.</p></div></section>',
          {'WWW-Authenticate':'Basic realm="Nexus Marine review staff", charset="UTF-8"'});
        return true;
      }
      if (req.method !== 'GET') {
        send(res,405,'Method not allowed','<p>The private staff queue is read-only.</p>',{Allow:'GET'});
        return true;
      }
      const leads = list.all();
      const total = count.get().total;
      const entries = leads.map(row => '<article class="card"><p class="kicker">Received · '
        + esc(row.reference) + '</p><h2>' + esc(row.model_name) + '</h2><p>Catalogue revision: '
        + esc(row.model_revision) + '</p><dl><dt>Name</dt><dd>' + esc(row.name)
        + '</dd><dt>Email</dt><dd>' + esc(row.email) + '</dd><dt>Organisation</dt><dd>'
        + esc(row.organisation || 'Not provided') + '</dd><dt>Market</dt><dd>' + esc(row.market)
        + '</dd><dt>Mission</dt><dd>' + esc(row.mission) + '</dd><dt>Received (UTC)</dt><dd>'
        + esc(row.receipt_at) + '</dd><dt>Consent version</dt><dd>' + esc(row.consent_version) + '</dd></dl></article>').join('');
      send(res,200,'Private staff queue','<section class="section"><div class="shell"><p class="kicker">Private staff review</p>'
        + '<h1>Enquiry queue</h1><p class="lead">' + esc(total) + (total === 1 ? ' enquiry' : ' enquiries')
        + ' received. Showing the latest ' + esc(leads.length) + '.</p><p>No outbound messages or price commitments are attached to these records.</p>'
        + (leads.length ? '<div class="grid">'+entries+'</div>' : '<p>No enquiries yet.</p>') + '</div></section>');
      return true;
    }
    const match = /^\/models\/([a-z0-9-]+)\/request\/?$/u.exec(pathname);
    if (!match) return false;
    const model = writable.get(match[1]);
    if (!model) {
      send(res,404,'Enquiry unavailable','<section class="section"><div class="shell"><h1>Enquiry unavailable</h1><p>This study is not accepting enquiries in this preview.</p><p><a href="/vessels">Return to the fleet</a></p></div></section>');
      return true;
    }
    if (req.method === 'GET') {
      send(res,200,'Register interest · '+model.name,formPage(model,issue(model)));
      return true;
    }
    if (req.method !== 'POST') {
      send(res,405,'Method not allowed','<p>This route accepts GET and POST only.</p>',{Allow:'GET, POST'});
      return true;
    }
    if (req.headers['sec-fetch-site'] === 'cross-site') {
      send(res,403,'Enquiry not accepted','<p>Open the vessel page in this preview and use its enquiry form.</p>');
      return true;
    }
    let data;
    try { data = await readForm(req); }
    catch (error) {
      if (!res.destroyed) send(res,error.status||400,'Enquiry not accepted',page(model,'<p>'+esc(error.message || 'The enquiry could not be read.')+'</p>'),
        error.status === 413 ? {Connection:'close'} : {});
      return true;
    }
    const token = data.get('request_key') || '';
    if (data.getAll('request_key').length !== 1 || !verify(model,token)) {
      send(res,403,'Enquiry form expired',page(model,'<p>This form has expired or is not for the current vessel revision. Your enquiry was not saved.</p><p><a href="'+esc(routeFor(model))+'">Open a fresh enquiry form</a></p>'));
      return true;
    }
    const { values, errors } = formData(data);
    if (errors.length) {
      // Invalid values are not stored. Bound what is reflected to the customer.
      const bounded = Object.fromEntries(Object.entries(values).map(([k,v]) => [k,v.slice(0,2000)]));
      send(res,422,'Check your enquiry · '+model.name,formPage(model,token,bounded,errors));
      return true;
    }
    const revision = versionOf(model);
    const digest = createHash('sha256').update(JSON.stringify({ slug:model.slug, model:model.name, revision, ...values, consentVersion:CONSENT_REV })).digest('hex');
    const issuedAt = new Date().toISOString();
    let record;
    let changes = 0;
    try {
      changes = save.run(token,createRef(),digest,model.slug,model.name,revision,values.name,values.email,values.organisation,values.market,values.mission,CONSENT_REV,issuedAt).changes;
      record = getExisting.get(token);
    } catch {
      // A storage failure must not generate a reference or promise follow-up.
      send(res,503,'Enquiry not confirmed',page(model,'<p>We could not confirm receipt. Please retry the same submission.</p>'));
      return true;
    }
    if (!record) {
      send(res,503,'Enquiry not confirmed',page(model,'<p>We could not confirm receipt. Please retry the same submission.</p>'));
      return true;
    }
    if (!stableEqual(record.payload_digest,digest)) {
      send(res,409,'Enquiry already received',page(model,'<p>A different enquiry has already been recorded from this form. No new entry was created.</p><p><a href="'+esc(routeFor(model))+'">Start a new enquiry</a></p>'));
      return true;
    }
    send(res,changes ? 201 : 200,'Interest registered · '+model.name,page(model,
      '<div class="card" role="status"><p class="kicker">Interest registered</p><h2>Enquiry received</h2>'
      + '<p>Reference <strong>' + esc(record.reference) + '</strong></p>'
      + '<p>Your interest is recorded in the private review queue. No email was sent and this is not a quote, reservation or order.</p></div>'
      + '<p><a href="/vessels">Return to the fleet</a></p>'));
    return true;
  };
  handler.close = () => db.close();
  return handler;
}
