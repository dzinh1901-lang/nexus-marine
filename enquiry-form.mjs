const ENTITY = Object.freeze({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'});
export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ENTITY[c]);

const consentCopy = 'I agree that Nexus Marine can use these details to assess this enquiry.';
export const routeFor = model => '/models/' + encodeURIComponent(model.slug) + '/request';

export function versionOf(model) {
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

export function page(model, body) {
  return '<section class="section"><div class="shell"><p class="kicker">Concept review · Interest only</p>'
    + '<h1>' + esc(model.name) + '</h1>' + body + '</div></section>';
}

export function formPage(model, token, values = {}, errors = [], { demo = false } = {}) {
  const [missionLabel, missionHelp] = namesFor(model);
  const field = (label, key, max, extra='') => '<div class="field"><label for="' + key + '">' + label + '</label>'
    + '<input id="' + key + '" name="' + key + '" maxlength="' + max + '" value="' + esc(values[key]) + '" ' + (demo ? extra.replace(/autocomplete="[^"]+"/, 'autocomplete="off"') : extra) + '></div>';
  const errorSummary = errors.length ? '<div class="card" role="alert"><h2>Check your enquiry</h2><ul>'
    + errors.map(item=>'<li>'+esc(item)+'</li>').join('') + '</ul></div>' : '';
  const lead = demo
    ? 'Try the enquiry form with sample details. Your entries stay in this tab. Nothing is sent to Nexus Marine or saved in a queue.'
    : 'Register interest in this vessel study. In this preview, enquiries are saved to the private staff queue; no email, quote, reservation or order is sent.';
  const formStart = demo
    ? '<noscript><p>Enable JavaScript to try the sample form.</p></noscript>'
      + '<script src="/sample-enquiry.js" defer></script>'
      + '<form class="card intake-form" data-sample hidden autocomplete="off" method="post">'
      + '<p><button type="button" class="button secondary" data-fill>Fill sample details</button></p>'
    : '<form class="card intake-form" method="post" action="' + esc(routeFor(model)) + '">'
      + '<input type="hidden" name="request_key" value="' + esc(token) + '">';
  return page(model, '<p class="lead">' + lead + '</p>'
    + '<p>' + esc(model.length) + ' · ' + esc(versionOf(model)) + '</p>'
    + '<p>Use sample data when testing. Do not enter sensitive, financial or customer data.</p>'
    + errorSummary
    + formStart
    + '<div class="grid">'
    + field('Full name','name',100,'autocomplete="name" required')
    + field('Email','email',254,'type="email" autocomplete="email" required')
    + field('Organisation (optional)','organisation',150,'autocomplete="organization"')
    + field('Operating market / region','market',100,'required')
    + '</div><div class="field"><label for="mission">' + esc(missionLabel) + '</label>'
    + '<p id="mission-hint">' + esc(missionHelp) + '</p>'
    + '<textarea id="mission" name="mission" rows="5" maxlength="2000" aria-describedby="mission-hint" required>' + esc(values.mission) + '</textarea></div>'
    + '<p><label class="consent"><input type="checkbox" name="consent" value="yes"'
    + (values.consent === 'yes' ? ' checked' : '') + ' required> ' + (demo ? 'I am using sample details only.' : consentCopy) + '</label></p>'
    + '<button type="submit" class="button">' + (demo ? 'Preview sample receipt' : 'Register interest') + '</button></form>'
    + (demo ? '<div class="card" data-receipt hidden tabindex="-1"><h2>Sample enquiry complete</h2><p>Sample reference <strong></strong></p><p>No enquiry was sent. This demonstration creates no quote, reservation or order.</p></div>' : '')
    + '<p><a href="/models/' + esc(encodeURIComponent(model.slug)) + '">Back to vessel</a></p>');
}
