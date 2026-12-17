import { findModel } from '../fleet.mjs';
import { formPage } from '../enquiry-form.mjs';
import { respond, setPageHeaders } from '../showroom.mjs';

// This entry point deliberately has no dependency on the local queue or its credentials.
export default function showroom(req, res) {
  const url = new URL(req.url, 'https://nexus-marine.invalid');
  const request = /^\/models\/([a-z0-9-]+)\/request\/?$/.exec(url.pathname);
  setPageHeaders(res, !request);
  const model = request && findModel(request[1]);
  const sample = model?.canEnquire && !model.research ? {
    title: 'Sample enquiry · ' + model.name,
    html: formPage(model, null, {}, [], { demo: true })
  } : null;
  return respond(req, res, url, sample);
}
