import fs from 'node:fs';
import assert from 'node:assert/strict';
import {newRoom,join,command,view} from '../online/engine.mjs';
import {ContentPager,renderTable} from '../online/table-view.mjs';

const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url)));
const data=read('questions-v0.9.json'),precision=read('data/answer-precision.json'),images=read('data/question-images.json'),manifest=read('data/testfragen-update-002.json');
assert.equal(data.questions.length,390);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let projections=0;
for(let index=0;index<data.questions.length;index++){
 const q=data.questions[index];
 let room=newRoom({id:'pool-'+index,name:'A',hash:'A',now:1});
 room=join(room,{name:'B',hash:'B',now:1});
 const send=(seat,action)=>{room=command(room,seat,action,{data,random:()=>((index+.5)/data.questions.length),now:2});};
 send(0,{type:'ready',value:true});send(1,{type:'ready',value:true});send(0,{type:'start'});
 assert.deepEqual(room.hand.question,q);
 assert.ok(!manifest.excludedIds.includes(q.id));
 const snapshot=structuredClone(room.hand.question);
 for(let phase=0;phase<4;phase++){
  room.hand.phase=phase;
  const v=view(room,0,images,precision),projected=v.hand.question;
  assert.equal(projected.unit,q.unit);
  assert.equal(projected.precision,precision[q.id]??null);
  assert.equal(Object.hasOwn(projected,'hint1'),phase>=1);
  assert.equal(Object.hasOwn(projected,'hint2'),phase>=2);
  assert.equal(Object.hasOwn(projected,'answer'),phase>=3);
  assert.equal(Object.hasOwn(projected,'explanation'),phase>=3);
  if(phase===3){assert.equal(projected.answer,q.answerValue);assert.equal(projected.explanation,q.answerExplanation);}
  const pager=new ContentPager(),html=renderTable(v,{pager,esc,num:n=>new Intl.NumberFormat('de-DE',{maximumFractionDigits:12}).format(n)});
  assert.ok(html.includes('in '+esc(q.unit)));
  if(precision[q.id])assert.ok(html.includes(precision[q.id]+' Nachkommastelle'));
  projections++;
 }
 assert.deepEqual(room.hand.question,snapshot,'Phasenprojektion verändert keinen gespeicherten Frage-Snapshot');
}
console.log(`PASS: ${data.questions.length} Online-Ziehpositionen aus echtem Pool, ${projections} phasengeschützte Ansichten/Tischdarstellungen, Einheiten/Genauigkeit/Erklärungen und zwölf Ausschlüsse.`);
