const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const B=require('../offline/bilingual.cjs'),data=JSON.parse(read('questions-v0.9.json')),vi=JSON.parse(read('data/questions-vi.json')),html=read('index.html');
assert.equal(data.questions.length,390);assert.deepEqual(Object.keys(vi.questions).sort(),data.questions.map(q=>q.id).sort());
const oldVi=JSON.parse(read('docs/redaktion/fragen-update-002-2026-12-24/vietnamesisch-vorher-290.json'));
for(const [id,entry]of Object.entries(oldVi.questions))assert.deepEqual(vi.questions[id],entry,id+' bestehende Übersetzung unverändert');
assert.equal(read('data/questions-vi.json'),read('site/dist/questions-vi.json'));
assert.deepEqual(JSON.parse(html.match(/const VI_DATA=(\{[\s\S]*?\});\n\/\* BILINGUAL_END \*\//)[1]),vi);
assert.ok(html.includes(read('offline/bilingual.cjs').replace('module.exports=createBilingualHelpers();','const Bilingual=createBilingualHelpers();')));
const blocks=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]),core=blocks[1].slice(blocks[1].indexOf('(()=>{'),blocks[1].indexOf('const DATA='));
const ctx={structuredClone,URL};vm.createContext(ctx);vm.runInContext(core+'globalThis.C=C;})();',ctx);const C=ctx.C;
let projections=0;
for(const q of data.questions){
 const e=B.matchingEntry(q,vi);assert.ok(e,q.id);
 assert.equal(e.sourceRevision,q.revision);assert.equal(e.reviewStatus,'editorially_checked');
 for(const field of ['question','hint1','hint2','unit','answerExplanation']){assert.equal(typeof e.vi[field],'string');assert.ok(e.vi[field].trim(),q.id+field);assert.equal(e.vi[field],e.vi[field].normalize('NFC'));assert.ok(!e.vi[field].includes('\ufffd'));}
 assert.equal(Boolean(e.vi.questionContext),Boolean(q.questionContext));
 for(const phase of ['question','hint1','hint2','answer','settled']){
  const publicQuestion=C.questionView(q,phase),p=B.project(e,publicQuestion);
  assert.equal(p.question,e.vi.question);assert.equal(p.unit,e.vi.unit);
  for(const field of ['hint1','hint2'])assert.equal(Object.hasOwn(p,field),Object.hasOwn(publicQuestion,field));
  assert.equal(Object.hasOwn(p,'answerExplanation'),Object.hasOwn(publicQuestion,'answerValue'));
  assert.equal(Object.hasOwn(p,'context'),Boolean(publicQuestion.context));projections++;
 }
 for(const field of B.SOURCE_FIELDS){const changed=structuredClone(q);changed[field]=typeof q[field]==='number'?q[field]+1:(q[field]??'')+' changed';assert.equal(B.matchingEntry(changed,vi),null,q.id+' stale '+field);}
 const changed=structuredClone(q);changed.revision++;assert.equal(B.matchingEntry(changed,vi),null);
}
assert.equal(B.matchingEntry({id:'missing'},vi),null);assert.equal(B.project(null,{}),null);
assert.equal(B.precisionNote(3),' · 3 chữ số thập phân');assert.equal(B.precisionNote(undefined),'');
const backing=new Map(),storage={getItem:k=>backing.get(k)??null,setItem:(k,v)=>backing.set(k,v),removeItem:k=>backing.delete(k)};
let pref=B.createPreference(()=>storage);assert.equal(pref.bind('party1'),false);assert.equal(pref.toggle().enabled,true);assert.equal(pref.bind('party1'),true);
pref=B.createPreference(()=>storage);assert.equal(pref.bind('party1'),true);assert.equal(pref.bind('party2'),false);assert.equal(backing.size,0);
assert.equal(pref.toggle().enabled,true);assert.equal(pref.toggle().enabled,false);
storage.setItem('crosspoke-offline-language-v1','bad JSON');pref=B.createPreference(()=>storage);assert.equal(pref.bind('party2'),false);
pref=B.createPreference(()=>{throw Error('blocked');});assert.equal(pref.bind('party'),false);assert.deepEqual(pref.toggle(),{enabled:true,saved:false});assert.equal(pref.bind('party'),true);
assert.ok(html.includes('aria-pressed="${languageOn}"'));assert.ok(html.includes('lang="vi"'));assert.ok(html.includes("case'toggleVietnamese':"));
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const precision=JSON.parse(read('data/answer-precision.json')),images=JSON.parse(read('data/question-images.json'));
const main={innerHTML:'',focus(){}},noop=()=>{},nodes=new Map();
const document={body:{classList:{toggle:noop}},querySelector(s){if(!nodes.has(s))nodes.set(s,{textContent:'',hidden:false,innerHTML:''});return nodes.get(s);},getElementById:()=>null};
const renderContext={C,Bilingual:B,VI_DATA:vi,DATA:data,QUESTION_IMAGES:images,ANSWER_PRECISION:precision,main,document,esc,fmt:String,formatAnswer:q=>String(q.answerValue),safeUrl:esc,btn:(label,action)=>`<button data-action="${action}">${label}</button>`,stats:()=>'',duration:String,screen:'game',persistent:true,saveError:false,modal:{open:false},contextOpen:false,explainOpen:false,displayHand:null,languagePreference:B.createPreference(()=>storage)};
renderContext.precisionNote=q=>Number.isInteger(precision[q.id])?' · '+precision[q.id]+' Nachkommastelle'+(precision[q.id]===1?'':'n'):'';
vm.createContext(renderContext);
vm.runInContext(html.match(/function questionImage\(q\)\{[^\n]+/)[0],renderContext);
vm.runInContext(html.slice(html.indexOf('function render(){'),html.indexOf('\nfunction openModal(')),renderContext);
let rendered=0;
for(const q of data.questions){
 renderContext.state={version:1,game:{id:'render-'+q.id,preset:'Quick',mode:'test',status:'active',initialPlayers:4,activePlayers:4,completedHands:0,activeElapsedMs:0,waiting:null,pendingNext:false,hand:{id:'hand-'+q.id,question:q,phase:'question',reason:'normal'}}};
 const g=renderContext.state.game;
 renderContext.languagePreference.bind(g.id);
 for(const phase of ['question','hint1','hint2','answer'])for(const bilingual of [false,true]){
  g.hand.phase=phase;
  if(renderContext.languagePreference.enabled!==bilingual)renderContext.languagePreference.toggle();
  vm.runInContext('render()',renderContext);
  const out=main.innerHTML,t=vi.questions[q.id].vi;
  assert.equal(out.includes('data-action="skip"'),phase==='question',q.id+' skip visibility '+phase);
  assert.ok(out.includes(esc(q.question)));
  assert.equal(out.includes('lang="vi"'),bilingual);
  if(bilingual){assert.ok(out.includes(esc(t.question)));for(const [field,open] of [['hint1',phase!=='question'],['hint2',['hint2','answer'].includes(phase)],['answerExplanation',phase==='answer']])assert.equal(out.includes(esc(t[field])),open,q.id+' rendered '+phase+' '+field);}
  assert.equal((out.match(/<img /g)||[]).length,images[q.id]?1:0);
  rendered++;
 }
 g.status='paused';vm.runInContext('render()',renderContext);assert.ok(!main.innerHTML.includes('lang="vi"'));assert.ok(!main.innerHTML.includes(esc(q.question)));assert.ok(!main.innerHTML.includes('data-action="skip"'));
 g.status='active';g.hand.phase='settled';g.hand.foldedAt='question';vm.runInContext('render()',renderContext);assert.ok(!main.innerHTML.includes(esc(vi.questions[q.id].vi.answerExplanation)));
 g.hand.earlyAnswerViewed=true;vm.runInContext('render()',renderContext);assert.ok(main.innerHTML.includes(esc(vi.questions[q.id].vi.answerExplanation)));
}
console.log(`PASS: ${data.questions.length} complete Vietnamese entries, ${projections} gated projections, ${rendered} actual HTML renderer cases plus pause/fold/optional answer, stale sources, precision, preference/reload/storage failures; embedded modules/data byte-consistent.`);
