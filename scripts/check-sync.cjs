const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('index.html'),data=JSON.parse(read('questions-v0.9.json')),previous=JSON.parse(read('questions-v0.8.json'));
assert.deepEqual(JSON.parse(html.match(/const DATA\s*=\s*(\{[\s\S]*?\});\s*\/\* BILINGUAL_START \*\//)[1]),data);
for(const f of ['index.html','questions-v0.9.json','questions-v0.8.json'])assert.equal(read(f),read('site/dist/'+f));
assert.equal(read('questions-v0.9.json'),read('data/questions-v0.9.json'));
assert.equal(read('questions-v0.8.json'),read('data/questions-v0.8.json'));
const previousUpdate=JSON.parse(read('data/testfragen-update-001.json')),update=JSON.parse(read('data/testfragen-update-002.json'));
assert.equal(previousUpdate.playableCount,290);assert.equal(previousUpdate.addedCount,104);assert.equal(previousUpdate.excludedNewIds.length,10);
assert.equal(update.baselineCount,290);assert.equal(update.addedCount,100);assert.equal(update.playableCount,390);assert.equal(update.notionCount,402);
assert.equal(data.questions.length,update.playableCount);assert.equal(new Set(data.questions.map(q=>q.id)).size,update.playableCount);assert.equal(data.releaseReady,false);
assert.deepEqual(data.questions.slice(0,290),JSON.parse(read('docs/redaktion/fragen-update-002-2026-12-24/bestand-vorher-290.json')).questions,'Alle 290 bisherigen Fragen unverändert');
assert.deepEqual(data.questions.slice(0,186),JSON.parse(read('docs/redaktion/testfragen-update-001-2026-12-22/bestand-vorher-186.json')).questions,'Alle 186 bisherigen Fragen unverändert');
assert.deepEqual(data.questions.map(q=>q.id),[...update.baselineIds,...update.addedIds]);
for(let i=0;i<30;i++){for(const k of ['id','question','answerValue','unit'])assert.deepEqual(data.questions[i][k],previous.questions[i][k]);if(data.questions[i].id!=='HUM-0001')assert.deepEqual(data.questions[i],previous.questions[i]);}
const rows=JSON.parse(read('docs/notion/rows.json')).results;assert.equal(rows.length,402);assert.equal(new Set(rows.map(r=>r['Fragen-ID'])).size,402);
const fields={'Frage':'question','Hinweis 1':'hint1','Hinweis 2':'hint2','Antwortwert':'answerValue','Einheit':'unit','Revision':'revision','Fragekontext':'questionContext','Antworterklärung':'answerExplanation','Kategorie':'category','Qualitätsstatus':'qualityStatus','Playtest':'playtestStatus','Hinweisprüfung':'hintReviewStatus','Bezugsdatum':'referenceDate'};
for(const q of data.questions){const r=rows.find(r=>r['Fragen-ID']===q.id);assert.ok(r);for(const [a,b] of Object.entries(fields))assert.equal(r[a]??'',q[b]??'',q.id+' '+a);assert.equal(r.Quelle,q.source.url);}
for(const id of update.excludedIds)assert.ok(!data.questions.some(q=>q.id===id),'Zurückgestellt: '+id);
assert.equal(update.excludedIds.length,12);
assert.deepEqual(update.excludedIds,previousUpdate.excludedIds,'Zwölf Ausschlüsse unverändert');
for(const id of [...previousUpdate.addedIds,...update.addedIds]){const q=data.questions.find(q=>q.id===id);assert.equal(q.qualityStatus,'source_checked');assert.equal(q.hintReviewStatus,'passed');assert.equal(q.playtestStatus,'pending');assert.equal(q.questionContext,null);}
const addedRows=rows.filter(r=>update.addedIds.includes(r['Fragen-ID']));assert.equal(addedRows.filter(r=>r.Schwierigkeitsgrad==='Leicht').length,80);assert.equal(addedRows.filter(r=>r.Schwierigkeitsgrad==='Mittelschwer').length,20);
console.log('PASS: 402 Notion-Einträge, 390 Testfragen (290 unverändert + 100 neue mit 80/20), zwölf ausgeschlossene IDs; JSON, HTML und Sites-Artefakte konsistent.');

const images=JSON.parse(read('data/question-images.json'));assert.equal(Object.keys(images).length,20);
const decision=JSON.parse(read('docs/redaktion/2026-11-28-bildauswahl.json'));
assert.deepEqual(Object.keys(images).sort(),[...Object.keys(decision.retained),...Object.keys(decision.added)].sort());
for(const id of Object.keys(decision.omitted))assert.ok(!images[id],id+' muss ohne Bild bleiben');
assert.deepEqual(JSON.parse(html.match(/const QUESTION_IMAGES=(\{[\s\S]*?\});\nfunction questionImage/)[1]),images);
for(const [id,image] of Object.entries(images)){assert.ok(data.questions.some(q=>q.id===id));assert.match(image.src,/^assets\/questions\/[A-Z]{3}-\d{4}\.(jpg|svg)$/);assert.deepEqual(fs.readFileSync(path.join(root,image.src)),fs.readFileSync(path.join(root,'site/dist',image.src))); }
console.log('PASS: 20 nach Nutzerstandard ausgewählte Bildzuordnungen und lokale/Sites-Bilddateien konsistent.');
