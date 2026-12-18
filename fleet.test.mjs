import test from 'node:test';
import assert from 'node:assert/strict';
import { models,categories,findModel,renderFleet } from './fleet.mjs';
const view = path => renderFleet(new URL(path,'http://127.0.0.1'));

test('R04 portfolio has 20 fleet concepts, two research entries and stable unique slugs',()=>{
 assert.equal(models.length,22);
 assert.equal(new Set(models.map(m=>m.slug)).size,22);
 assert.equal(models.filter(m=>m.track==='fleet').length,20);
 assert.equal(models.filter(m=>m.track==='research').length,2);
 assert.equal(findModel('pilot-15').name,'1551 Pilot');
 assert.equal(findModel('fish-35').name,'1357 Fisher');
 assert.notEqual(findModel('jt71-p').name,findModel('1771').name);
 assert.equal(findModel('et26').name,'2662 Electric Tug');
});

test('canonical detail routes preserve evidence and gate interest vs research',()=>{
 for(const m of models){
  const path=(m.track==='research'?'/research/':'/models/')+m.slug;
  const page=view(path);
  assert.equal(page.title,m.name);
  assert.match(page.html,m.slug==='tx18m-hf'?/TX18M HF R04 exterior review/:m.slug==='pilot-22'?/1212 Pilot 21 m design brief/:/Fleet Catalogue R04 pp\./);
  if(!m.canEnquire){
   assert.doesNotMatch(page.html,/\/request"/);
   assert.match(page.html,/No quote, reservation or order request/);
  }else{
   assert.ok(page.html.includes(path+'/request'));
  }
 }
 assert.equal(view('/models/electric-foil'),null);
 assert.equal(view('/research/et26'),null);
 assert.equal(view('/models/pilot-15/request'),null);
 assert.equal(view('/models/unknown'),null);
});

test('finder filters by previous names, keeps category route distinct and escapes submitted text',()=>{
 const page=view('/vessels?q=Pilot+15');
 assert.ok(page.html.includes('1551 Pilot'));
 assert.ok(!page.html.includes('1357 Fisher'));
 for(const query of ['1357','Fish+35','5353']){
  const fish=view('/vessels?q='+query);
  assert.match(fish.html,/1357 Fisher/);
  assert.match(fish.html,/\/models\/fish-35/);
 }
 const category=view('/vessels/sportfishing?sort=name');
 assert.ok(category.html.includes('1357 Fisher'));
 assert.ok(!category.html.includes('1551 Pilot'));
 assert.match(view('/vessels?q=%3Cscript%3E').html,/value="&lt;script&gt;"/);
 assert.doesNotMatch(view('/vessels?q=%3Cscript%3E').html,/<script>/);
 assert.match(view('/vessels?q=zzzzzzzzz').html,/No matching vessels/);
});

test('scroll and linked spreads resolve all catalogue records',()=>{
 const show=view('/catalogue');
 assert.match(show.html,/Fleet catalogue/);
 for(const c of categories)assert.ok(show.html.includes('id="'+c.key+'"'));
 for(const c of categories){
  const group=models.filter(m=>m.category===c.key);
  group.forEach((m,i)=>{
   const result=view('/catalogue/'+c.key+'/'+(i+1));
   assert.ok(result.title.includes(m.name));
   assert.ok(result.html.includes((m.track==='research'?'/research/':'/models/')+m.slug));
  });
 }
 assert.equal(view('/catalogue/tenders-chase/4'),null);
 assert.match(view('/catalogue/tenders-chase/3').html,/\/catalogue\/sportfishing\/1/);
});

test('comparison is capped, canonical, basis-preserving and shareable by query',()=>{
 const result=view('/compare?m=pilot-15&m=1771&m=pilot-15&m=fish-35&m=et26');
 const table=result.html.split('<table')[1];
 assert.ok(table.includes('15.00 m bare hull'));
 assert.ok(table.includes('7.10 m overall'));
 assert.ok(table.includes('10.60 m concept length'));
 assert.ok(!table.includes('26.0 m over fenders'));
 assert.match(result.html,/not directly interchangeable/);
 assert.match(view('/compare?m=invalid').html,/Select vessels above/);
});
