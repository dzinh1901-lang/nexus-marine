import { renderFleet } from './fleet.mjs';
import { wrap, home, renderUtility } from './shell.mjs';
import { campaign } from './campaign.mjs';

export function setPageHeaders(res, allowSubmit = true) {
  res.setHeader('X-Robots-Tag','noindex, nofollow');
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'; form-action " + (allowSubmit ? "'self'" : "'none'"));
}

function send(res,status,body,type='text/html; charset=utf-8'){
  res.writeHead(status,{'Content-Type':type});
  res.end(body);
}

export async function respond(req, res, url, extraPage = null) {
  if(req.method!=='GET'&&req.method!=='HEAD'){res.setHeader('Allow','GET, HEAD');return send(res,405,'Method not allowed','text/plain');}
  if(url.pathname==='/robots.txt')return send(res,200,'User-agent: *\nDisallow: /\n','text/plain');
  const page=extraPage ?? (url.pathname==='/'?home:url.pathname==='/stories/the-pilot-run'?campaign:await renderFleet(url)??renderUtility(url.pathname));
  if(page)return send(res,200,wrap(page.title,page.html,url.pathname));
  return send(res,404,wrap('Page not found','<section class="section shell"><h1>Page not found</h1><a href="/vessels" class="button">Return to the fleet</a></section>'));
}
