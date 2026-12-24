const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),data=JSON.parse(fs.readFileSync(path.join(root,'questions-v0.9.json'),'utf8'));
const blocks=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]);blocks.forEach(b=>new vm.Script(b));
const core=blocks[1].slice(blocks[1].indexOf('(()=>{'),blocks[1].indexOf('const DATA='));
const ctx={structuredClone,URL};vm.createContext(ctx);vm.runInContext(core+'globalThis.C=C;})();',ctx);const C=ctx.C;
const expected=390,imported=C.importDataset(data,'test');assert.equal(C.eligible(imported,'test').length,expected);
const seen=[],history={};let chosen;
for(let i=0;i<expected;i++){chosen=C.selectQuestion(imported,'test',history,seen,[],()=>0.37);assert.equal(chosen.kind,'selected');assert.ok(!seen.includes(chosen.question.id));seen.push(chosen.question.id);}
assert.equal(new Set(seen).size,expected);assert.equal(C.selectQuestion(imported,'test',history,seen,[],()=>0.5).kind,'repeat_confirmation');
for(const q of data.questions){for(const phase of ['question','hint1','hint2','answer']){const v=C.questionView(q,phase);assert.equal(v.unit,q.unit);assert.equal(Object.hasOwn(v,'answerValue'),phase==='answer');assert.equal(Object.hasOwn(v,'hint1'),phase!=='question');assert.equal(Object.hasOwn(v,'hint2'),['hint2','answer'].includes(phase));}}
const dup=structuredClone(data);dup.questions.push(dup.questions[0]);assert.throws(()=>C.importDataset(dup,'test'));
assert.throws(()=>C.importDataset(data,'release'));
const precision=JSON.parse(fs.readFileSync(path.join(root,'data/answer-precision.json'),'utf8'));
for(const q of data.questions.slice(30))if(!Number.isInteger(q.answerValue))assert.ok(precision[q.id]>0,q.id+' benötigt sichtbare Genauigkeit');
assert.equal(precision['SPO-0008'],2);assert.equal(precision['ECO-0014'],2);assert.equal(precision['ENT-0005'],1);assert.equal(precision['ENT-0017'],undefined);
assert.ok(html.includes('${precisionNote(q)}'));assert.ok(html.includes('${DATA.questions.length} Testfragen'));
const precisionSource=html.match(/const ANSWER_PRECISION=[\s\S]*?const formatAnswer=[^\n]+/)[0];
const precisionContext={Intl,Number,fmt:n=>String(n),q:data.questions.find(q=>q.id==='SPO-0020')};vm.createContext(precisionContext);
vm.runInContext(precisionSource+';globalThis.note=precisionNote(q);globalThis.answer=formatAnswer(q);',precisionContext);
assert.equal(precisionContext.note,' · 3 Nachkommastellen');assert.equal(precisionContext.answer,'42,195');
for(const [id,n] of Object.entries({'FOD-0029':1,'SCI-0024':1,'SPO-0020':3,'SPO-0021':2,'SPO-0023':2}))assert.equal(precision[id],n);
for(const [id,n] of Object.entries({'GEO-0034':1,'FOD-0032':1,'FOD-0039':1,'SCI-0039':1,'TEC-0040':1,'SPO-0033':2,'SPO-0037':2,'SPO-0039':2,'CUR-0034':1}))assert.equal(precision[id],n);
console.log(`PASS: Standalone-Syntax/Import, ${expected} Fragen ohne Wiederholung, Phasenschutz für alle ${expected*4} Projektionen, defekte Daten/Release-Sperre, Genauigkeit einschließlich drei Nachkommastellen.`);
