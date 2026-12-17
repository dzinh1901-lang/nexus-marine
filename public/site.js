// Meridian Navigation.tsx and dialogFocus.ts adapted to native HTML and browser JS.
// No framework, portfolio hooks or external services are required.
for (const menu of document.querySelectorAll('details.mobile-nav')) {
 menu.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary')?.focus(); }
 });
}
const header = document.querySelector('[data-public-navigation]');
const dialog = document.querySelector('#public-menu');
if (header && typeof dialog?.showModal === 'function') {
 const trigger=header.querySelector('.menu-trigger'), close=dialog.querySelector('.menu-close');
 const toggle=dialog.querySelector('.menu-fleet-toggle'), fleet=dialog.querySelector('#menu-fleet-links');
 const fallback=header.querySelector('details.mobile-nav');
 let previousOverflow='';
 const fold=()=>{toggle.setAttribute('aria-expanded','false');toggle.querySelector('span').textContent='+';fleet.hidden=true;};
 const updateNavigation=()=>{
  const solid=!document.body.classList.contains('meridian-home') || window.scrollY>60;
  header.classList.toggle('is-solid',solid);header.classList.toggle('is-cinematic',!solid);
 };
 trigger.addEventListener('click',()=>{
  if(dialog.open)return;
  previousOverflow=document.body.style.overflow;
  dialog.showModal();document.body.style.overflow='hidden';trigger.setAttribute('aria-expanded','true');close.focus();
 });
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{
  document.body.style.overflow=previousOverflow;trigger.setAttribute('aria-expanded','false');fold();trigger.focus({preventScroll:true});
 });
 toggle.addEventListener('click',()=>{const open=fleet.hidden;fleet.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('span').textContent=open?'−':'+';});
 // Keep keyboard navigation inside the active native modal, including its edges.
 dialog.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const controls=Array.from(dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]')).filter(element=>element.tabIndex>=0&&element.getClientRects().length>0);
  const first=controls[0],last=controls.at(-1),active=document.activeElement;
  if(!first||!last){event.preventDefault();dialog.focus();return;}
  if(!dialog.contains(active)||(event.shiftKey?active===first:active===last)){event.preventDefault();(event.shiftKey?last:first).focus();}
 });
 for(const link of dialog.querySelectorAll('a[href]'))link.addEventListener('click',()=>dialog.close());
 // Only remove the functional details fallback once enhancement is installed.
 fallback.hidden=true;trigger.hidden=false;header.classList.add('nav-enhanced');
 updateNavigation();window.addEventListener('scroll',updateNavigation,{passive:true});
}
