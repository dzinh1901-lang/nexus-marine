import { createServer } from 'node:http';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import showroom from './api/showroom.js';
import { models, categories } from './fleet.mjs';

async function fixture(t) {
  const server = createServer(showroom);
  await new Promise((done, fail) => {
    server.once('error', fail);
    server.listen(0, '127.0.0.1', done);
  });
  t.after(() => new Promise(done => server.close(done)));
  const base = 'http://127.0.0.1:' + server.address().port;
  return async (path, status = 200, method = 'GET') => {
    const response = await fetch(base + path, { method });
    assert.equal(response.status, status, path);
    assert.match(response.headers.get('x-robots-tag'), /noindex/);
    return { html: await response.text(), headers: response.headers };
  };
}

test('hosted showroom renders the R06 fleet, every catalogue spread and repeated query keys', async t => {
  const get = await fixture(t);
  for (const path of ['/', '/catalogue', '/support', '/accessibility', '/build-and-delivery',
    '/resources', '/stories/the-pilot-run', '/privacy', '/compare', '/vessels']) {
    assert.match((await get(path)).html, /Nexus Marine/);
  }
  for (const { key } of categories) {
    await get('/vessels/' + key);
    const group = models.filter(model => model.category === key);
    for (const [i, model] of group.entries()) {
      const path = (model.research ? '/research/' : '/models/') + model.slug;
      await get(path);
      const spread = await get('/catalogue/' + key + '/' + (i + 1));
      assert.ok(spread.html.includes(path));
    }
  }
  const search = await get('/vessels?q=Pilot+15');
  assert.match(search.html, /1551 Pilot/);
  assert.doesNotMatch(search.html, /1357 Fisher/);
  const comparison = (await get('/compare?m=pilot-15&m=1771&m=fish-35')).html.split('<table')[1];
  for (const term of ['15.00 m bare hull', '7.10 m overall', '10.60 m concept length']) {
    assert.ok(comparison.includes(term));
  }
});

test('production serves only browser demos without staff access or writable endpoints', async t => {
  const get = await fixture(t);
  for (const model of models) {
    const path = '/models/' + model.slug + '/request';
    const { html, headers } = await get(path, model.canEnquire ? 200 : 404);
    if (!model.canEnquire) continue;
    assert.match(headers.get('content-security-policy'), /form-action 'none'/);
    assert.match(html, /data-sample hidden/);
    assert.match(html, /sample-enquiry\.js/);
    assert.doesNotMatch(html, /request_key|private staff queue/);
    await get(path, 405, 'POST');
  }
  for (const path of ['/staff', '/staff/', '/research/tx18m-hf/request', '/portal', '/api/showroom', '/.data/requests.sqlite']) {
    await get(path, 404);
  }
  assert.match((await get('/robots.txt')).html, /Disallow: \//);
});
