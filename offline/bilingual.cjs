// Offline display helpers. No game transitions and no remote requests.
function createBilingualHelpers(){
 const SOURCE_FIELDS=['question','hint1','hint2','unit','questionContext','answerExplanation','referenceDate','answerValue'];
 function matchingEntry(snapshot,data){
  if(!snapshot||data?.schemaVersion!==1||data.language!=='vi')return null;
  const entry=data.questions?.[snapshot.id];
  if(!entry||entry.reviewStatus!=='editorially_checked'||entry.sourceRevision!==snapshot.revision)return null;
  if(!SOURCE_FIELDS.every(k=>(entry.source?.[k]??null)===(snapshot[k]??null)))return null;
  return entry;
 }
 function project(entry,visible){
  if(!entry||!visible)return null;
  const t=entry.vi,result={question:t.question,unit:t.unit};
  if(visible.context&&t.questionContext)result.context=t.questionContext;
  for(const key of ['hint1','hint2'])if(Object.hasOwn(visible,key))result[key]=t[key];
  if(Object.hasOwn(visible,'answerValue'))result.answerExplanation=t.answerExplanation;
  return result;
 }
 function precisionNote(digits){return Number.isInteger(digits)&&digits>0?' · '+digits+' chữ số thập phân':'';}
 function createPreference(getStorage){
  const key='crosspoke-offline-language-v1';let gameId=null,enabled=false;
  return {
   bind(nextId){
    if(gameId===nextId)return enabled;
    gameId=nextId;enabled=false;
    if(!gameId)return enabled;
    try{const store=getStorage(),saved=JSON.parse(store.getItem(key)||'null');
     if(saved?.gameId===gameId&&typeof saved.enabled==='boolean')enabled=saved.enabled;
     else store.removeItem(key);
    }catch{}return enabled;
   },
   toggle(){if(!gameId)return {enabled:false,saved:false};enabled=!enabled;let saved=false;
    try{getStorage().setItem(key,JSON.stringify({gameId,enabled}));saved=true;}catch{}
    return {enabled,saved};
   },
   get enabled(){return enabled;},get gameId(){return gameId;}
  };
 }
 return {SOURCE_FIELDS,matchingEntry,project,precisionNote,createPreference};
}
module.exports=createBilingualHelpers();
