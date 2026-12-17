const campaign=document.querySelector('[data-campaign]');
if(campaign){
 const opt=window.matchMedia('(prefers-reduced-motion: reduce)');
 const toggle=campaign.querySelector('.story-toggle');
 let manual=false;
 const motion=()=>{const stopped=opt.matches||manual;campaign.classList.toggle('still',stopped);toggle.setAttribute('aria-pressed',String(stopped));toggle.textContent=opt.matches?'Motion off: device setting':manual?'Resume motion':'Pause motion';toggle.disabled=opt.matches};
 toggle.hidden=false;toggle.addEventListener('click',()=>{manual=!manual;motion()});opt.addEventListener('change',motion);motion();
 const links=[...campaign.querySelectorAll('.story-chapters a')], beats=[...campaign.querySelectorAll('[data-beat]')], frames=[...campaign.querySelectorAll('[data-story-frame]')];
 const labels={approach:'01 / The route',alongside:'02 / The transfer',detail:'03 / The working deck'};
 const select=id=>{
  for(const link of links){if(link.hash==='#'+id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}
  if(labels[id]){
   frames.forEach(f=>f.classList.toggle('is-scene',f.dataset.storyFrame===id));
   campaign.querySelector('[data-story-caption]').textContent=labels[id]+' · Illustrative concept';
  }
 };
 for(const link of links)link.addEventListener('click',()=>select(link.hash.slice(1)));
 if('IntersectionObserver' in window){
  const obs=new IntersectionObserver(list=>{const next=list.find(x=>x.isIntersecting);if(next)select(next.target.id)},{rootMargin:'-26% 0px -44% 0px'});
  [...beats,campaign.querySelector('#film'),campaign.querySelector('#vessel')].forEach(x=>obs.observe(x));
 }
 const player=campaign.querySelector('video'), play=campaign.querySelector('.film-start'), status=campaign.querySelector('.story-film-status');
 play.hidden=false;
 play.addEventListener('click',async()=>{status.textContent='';try{await player.play();player.focus();play.hidden=true}catch{status.textContent='The film couldn’t start. The storyboard and stills remain available.'}});
 player.addEventListener('playing',()=>{play.hidden=true});
 const gallery=[...campaign.querySelectorAll('[data-story-lightbox]')], dialog=campaign.querySelector('.story-lightbox');
 if(typeof dialog.showModal==='function'){
  let active=0,source;
  const render=()=>{const entry=gallery[active],img=dialog.querySelector('img');img.src=entry.href;img.alt=entry.dataset.storyAlt;dialog.querySelector('h3').textContent=entry.dataset.storyTitle+' — '+(active+1)+' of '+gallery.length};
  gallery.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();source=a;active=i;render();dialog.showModal();dialog.querySelector('[aria-label^="Close"]').focus()}));
  const step=d=>{active=(active+d+gallery.length)%gallery.length;render()};
  dialog.querySelector('[data-lightbox-prev]').addEventListener('click',()=>step(-1));dialog.querySelector('[data-lightbox-next]').addEventListener('click',()=>step(1));
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
  dialog.addEventListener('close',()=>source?.focus());
 }
}
