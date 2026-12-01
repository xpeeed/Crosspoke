from pathlib import Path
import sys, tempfile
root=Path(__file__).resolve().parent.parent
output=Path(sys.argv[1]) if len(sys.argv)>1 else Path(tempfile.mkdtemp(prefix='crosspoke-restore-qa-'))
output.mkdir(parents=True,exist_ok=True)
s=root.joinpath('index.html').read_text();a=s.index("(()=>{'use strict';const modules=");b=s.index('const DATA=',a)
core=s[a:b]+'window.TestCore=C;})();'
data=root.joinpath('questions-v0.9.json').read_text();runner=root.joinpath('scripts/check-restoration.cjs').read_text()
extra='''
const C=window.TestCore;let n=0;const prefix='crosspoke-qa-'+Date.now();
const open=()=>C.IndexedDbStorage.open(prefix+'-'+(++n));
async function extraTests(){let passed=0;
 const storage=await open(),s=C.initialState();s.version=1;
 const results=await Promise.allSettled([storage.commit(0,s),storage.commit(0,s)]);
 if(results.filter(r=>r.status==='fulfilled').length!==1||results.find(r=>r.status==='rejected').reason.message!=='STALE_STATE')throw Error('Atomic CAS');passed++;storage.close();
 for(const field of ['schema','phase','snapshot','history']){
  const st=await open();const c=new C.Controller(st,{dataset:DATA,mode:'test',now:()=>1000,id:()=>Math.random().toString(),random:()=>0,telemetry:false});
  let s=await c.dispatch({id:'s',expectedVersion:0,action:{type:'start',preset:'Quick',players:4}});
  if(field==='schema')s.schemaVersion=99;
  if(field==='phase')s.game.hand.phase='broken';
  if(field==='snapshot')delete s.game.hand.question.hint2;
  if(field==='history')s.history[s.game.hand.question.id].shownCount=-1;
  await new Promise((resolve,reject)=>{const tx=st.db.transaction('state','readwrite');tx.objectStore('state').put(s,'root');tx.oncomplete=resolve;tx.onabort=reject;});
  let rejected=false;try{await st.load()}catch{rejected=true;}if(!rejected)throw Error('Corrupt '+field+' accepted');
  const raw=await new Promise(resolve=>{st.db.transaction('state','readonly').objectStore('state').get('root').onsuccess=e=>resolve(e.target.result)});
  if(JSON.stringify(raw)!==JSON.stringify(s))throw Error('Corrupt save changed');passed++;st.close();
 }
 return passed;
}
document.querySelector('button').onclick=async()=>{try{const r=await runRestorationTests(C,DATA,open);const extra=await extraTests();document.querySelector('pre').textContent=r.results.join('\\n')+'\\nPASS atomic simultaneous CAS + 4 corrupt-save preservation cases\\nTOTAL '+(r.passed+extra)+' PASS – real IndexedDB';}catch(e){document.querySelector('pre').textContent='FAIL '+e.stack;}};
'''
output.joinpath('qa-restoration.html').write_text('<!doctype html><meta charset="utf-8"><h1>Crosspoke v0.2.6 IndexedDB QA</h1><button>Persistenztests starten</button><pre>Bereit</pre><script>'+core+'const DATA='+data+';'+runner+extra+'</script>')
output.joinpath('qa-storage-unavailable.html').write_text(s.replace("await C.IndexedDbStorage.open('crosspoke-standalone-v1')","await Promise.reject(Error('QA_STORAGE_UNAVAILABLE'))"))
print('Local-only QA fixtures prepared:', output)
