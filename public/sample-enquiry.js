// The public showroom has no intake endpoint. Only reveal the form once connected.
const sample = document.querySelector('form[data-sample]');
const receipt = document.querySelector('[data-receipt]');
if (sample && receipt) {
  sample.addEventListener('submit', event => {
    event.preventDefault();
    const bytes = crypto.getRandomValues(new Uint8Array(7));
    const reference = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    receipt.querySelector('strong').textContent = 'NM-DEMO-' + reference;
    sample.reset();
    sample.hidden = true;
    receipt.hidden = false;
    receipt.focus();
  });
  sample.querySelector('[data-fill]').addEventListener('click', () => {
    const details = {
      name: 'Alex Example',
      email: 'alex@example.invalid',
      organisation: 'Example Marine',
      market: 'Coastal Australia',
      mission: 'Review the boarding layout and operating range for a coastal route.'
    };
    for (const [key, value] of Object.entries(details)) sample.elements.namedItem(key).value = value;
    sample.elements.namedItem('consent').focus();
  });
  sample.hidden = false;
}
