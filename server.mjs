import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { models, renderFleet } from './fleet.mjs';
import { createIntake } from './intake.mjs';
import { wrap, home, renderUtility } from './shell.mjs';
import { campaign } from './campaign.mjs';

const allowedAsset = /^\/(?:site\.(?:css|js)|catalogue-editorial\.css|campaign\.js|media\/[a-z0-9-]+\.(?:svg|webp|webm|mp4|vtt|woff))$/;
const contentTypes={woff:'font/woff',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',svg:'image/svg+xml',webp:'image/webp',webm:'video/webm',mp4:'video/mp4',vtt:'text/vtt; charset=utf-8'};
const root = dirname(fileURLToPath(import.meta.url));
function send(res,status,body,type='text/html; charset=utf-8'){
 res.writeHead(status,{'Content-Type':type});res.end(body);
}
export async function makeServer({dbPath=resolve(root,'.data/requests.sqlite'),staffPassword=process.env.NM_STAFF_PASSWORD}={}){
 if(dbPath!==':memory:')await mkdir(dirname(dbPath),{recursive:true,mode:0o700});
 const intake=await createIntake({dbPath,staffPassword,models,wrap});
 const server=createServer(async(req,res)=>{
  try{
   res.setHeader('X-Robots-Tag','noindex, nofollow');
   res.setHeader('Cache-Control','private, no-store');
   res.setHeader('X-Content-Type-Options','nosniff');
   res.setHeader('Referrer-Policy','no-referrer');
   res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'; form-action 'self'");
   const url=new URL(req.url,'http://'+(req.headers.host??'localhost'));
   if(allowedAsset.test(url.pathname)&&req.method==='GET'){
    try{
     const bytes=await readFile(root+'/public'+url.pathname), type=contentTypes[url.pathname.split('.').at(-1)];
     if(type.startsWith('video/')){
      res.setHeader('Accept-Ranges','bytes');
      const range=req.headers.range;
      if(range){
       const m=/^bytes=(\d*)-(\d*)$/.exec(range);
       const start=m?.[1]?Number(m[1]):m?.[2]?Math.max(0,bytes.length-Number(m[2])):NaN;
       const end=m?.[1]&&m?.[2]?Math.min(bytes.length-1,Number(m[2])):bytes.length-1;
       if(!Number.isSafeInteger(start)||start<0||start>=bytes.length||end<start){
        res.setHeader('Content-Range','bytes */'+bytes.length);return send(res,416,'Range not satisfiable','text/plain');
       }
       res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+bytes.length);
       res.setHeader('Content-Length',String(end-start+1));
       return send(res,206,bytes.subarray(start,end+1),type);
      }
     }
     res.setHeader('Content-Length',String(bytes.length));
     return send(res,200,bytes,type);
    }catch{return send(res,404,'Not found','text/plain');}
   }
   if(await intake(req,res,url))return;
   if(req.method!=='GET'&&req.method!=='HEAD'){res.setHeader('Allow','GET, HEAD');return send(res,405,'Method not allowed','text/plain');}
   if(url.pathname==='/robots.txt')return send(res,200,'User-agent: *\nDisallow: /\n','text/plain');
   const page=url.pathname==='/'?home:url.pathname==='/stories/the-pilot-run'?campaign:await renderFleet(url)??renderUtility(url.pathname);
   if(page)return send(res,200,wrap(page.title,page.html,url.pathname));
   return send(res,404,wrap('Page not found','<section class="section shell"><h1>Page not found</h1><a href="/vessels" class="button">Return to the fleet</a></section>'));
  }catch(err){
   console.error('Request error',err?.code??err?.name??'Unknown');
   if(!res.headersSent)send(res,500,wrap('Preview unavailable','<section class="section shell"><h1>Preview temporarily unavailable.</h1><p>No confirmation was issued. Please try again.</p></section>'));else res.end();
  }
 });
 server.on('close',()=>intake.close?.());
 return server;
}
const arg=k=>process.argv.includes(k)?process.argv[process.argv.indexOf(k)+1]:undefined;
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const app=await makeServer({dbPath:process.env.NM_DB_PATH?resolve(process.env.NM_DB_PATH):undefined});
 const host=arg('--host')??process.env.HOST??'127.0.0.1', port=Number(arg('--port')??process.env.PORT??4173);
 app.listen(port,host,()=>console.log('Nexus Marine review running locally on '+port));
}
