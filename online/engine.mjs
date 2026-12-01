// Crosspoke online domain: pure transitions, private room state never returned directly.
export const PRESETS={Quick:{stack:1000,hands:3},Standard:{stack:2000,hands:3},'Deep Stack':{stack:4000,hands:4}};
const LADDER=[[25,50],[50,100],[100,200],[200,400],[300,600],[500,1000],[750,1500],[1000,2000],[1500,3000],[2000,4000],[3000,6000]];
export const need=(v,code='INVALID_ACTION')=>{if(!v)throw Error(code)};
const living=r=>r.players.filter(p=>!p.out&&p.stack>0);
const contenders=r=>r.players.filter(p=>p.inHand&&!p.folded);
const movable=r=>contenders(r).filter(p=>p.stack>0&&!p.leaving);
const next=(r,seat,predicate)=>{for(let k=1;k<=r.players.length;k++){const p=r.players[(seat+k)%r.players.length];if(predicate(p))return p.seat;}return null;};
export function amount(text){need(typeof text==='string'&&/^-?\d{1,15}([.,]\d{1,9})?$/.test(text),'INVALID_NUMBER');const normalized=text.replace(',','.');need(Number.isFinite(Number(normalized)),'INVALID_NUMBER');return normalized;}
export function decimal(s){s=String(s);need(/^-?\d+(\.\d+)?$/.test(s),'INVALID_NUMBER');let [a,b='']=s.split('.'),negative=a.startsWith('-');a=a.replace('-','');return {v:BigInt(a+b)*(negative?-1n:1n),n:b.length};}
function diff(a,b){const x=decimal(a),y=decimal(b),n=Math.max(x.n,y.n);return {v:(x.v*10n**BigInt(n-x.n)-y.v*10n**BigInt(n-y.n)),n};}
function compare(a,b){const n=Math.max(a.n,b.n),x=(a.v<0n?-a.v:a.v)*10n**BigInt(n-a.n),y=(b.v<0n?-b.v:b.v)*10n**BigInt(n-b.n);return x<y?-1:x>y?1:0;}
export function newRoom({id,name,hash,preset='Standard',now=Date.now()}){need(PRESETS[preset],'INVALID_PRESET');return {schema:1,id,preset,host:0,revision:0,created:now,updated:now,expires:now+604800000,status:'lobby',players:[{seat:0,name:validName(name),hash,ready:false,stack:0}],commands:[],completed:0,seen:[],blocked:[],reports:[],removed:0,hand:null};}
function validName(n){need(typeof n==='string'&&n.trim().length>=1&&n.trim().length<=24&&!/[\x00-\x1f<>]/.test(n),'INVALID_NAME');return n.trim();}
function aliveSeat(p){return !p.out&&p.stack>0;}
function pay(p,n){need(Number.isSafeInteger(n)&&n>=0&&n<=p.stack,'INVALID_AMOUNT');p.stack-=n;p.round+=n;p.total+=n;}
function handStart(r,data,random,repeat=false,positions=null){const active=living(r);if(active.length<2){r.status='finished';r.winner=active[0]?.seat??null;return;}let pool=data.questions.filter(q=>!r.blocked.includes(q.id)&&!r.seen.includes(q.id));if(!pool.length){if(!repeat){r.status='pool';r.ready=[];r.players.forEach(p=>p.ready=false);return;}pool=data.questions.filter(q=>!r.blocked.includes(q.id));}need(pool.length,'NO_QUESTIONS');
 const index=Math.min(pool.length-1,Math.floor(random()*pool.length)),q=structuredClone(pool[index]);r.seen.push(q.id);
 const previous=r.hand;let dealer=positions?.dealer??(previous?next(r,previous.dealer,aliveSeat):active[0].seat),sb,bb;
 if(positions){sb=positions.sb;bb=positions.bb;}else if(active.length===2){if(previous){bb=next(r,previous.bb,aliveSeat);dealer=active.find(p=>p.seat!==bb).seat;}else bb=next(r,dealer,aliveSeat);sb=dealer;}else{sb=next(r,dealer,aliveSeat);bb=next(r,sb,aliveSeat);}
 const level=Math.floor(r.completed/PRESETS[r.preset].hands),base=LADDER[Math.min(level,LADDER.length-1)],factor=2**Math.max(0,level-LADDER.length+1);need(Number.isSafeInteger(base[1]*factor),'BLIND_OVERFLOW');
 r.hand={id:`${r.id}-${r.game}-${r.completed}-${r.seen.length}`,question:q,dealer,sb,bb,small:base[0]*factor,big:base[1]*factor,phase:0,stage:'estimate',actor:null,target:base[1]*factor,lastRaise:base[1]*factor,result:null,annul:[],resume:[]};r.status='playing';r.ready=[];
 for(const p of r.players){p.inHand=aliveSeat(p);p.folded=false;p.round=0;p.total=0;p.estimate=null;p.actedAt=null;p.ready=false;}
 pay(r.players[sb],Math.min(r.players[sb].stack,r.hand.small));pay(r.players[bb],Math.min(r.players[bb].stack,r.hand.big));invariant(r);
}
function activeHand(r){need(r.status==='playing'&&r.hand&&!r.hand.result,'NOT_PLAYING');}
function removeLeavers(r){for(const p of r.players){if(p.leaving){r.removed+=p.stack;p.stack=0;p.out=true;}else if(p.inHand&&p.stack===0)p.out=true;}}
function finish(r,uncontested=false){const h=r.hand;need(!h.result,'ALREADY_SETTLED');
 // Refund only unmatched top contribution, including an opponent who folded.
 let sorted=r.players.filter(p=>p.total>0).sort((a,b)=>b.total-a.total);if(sorted[0]&&(!sorted[1]||sorted[0].total>sorted[1].total)){let top=sorted[0],refund=top.total-(sorted[1]?.total||0);top.total-=refund;top.stack+=refund;}
 const levels=[...new Set(r.players.map(p=>p.total).filter(Boolean))].sort((a,b)=>a-b);let prev=0,pots=[];
 for(const level of levels){const contributors=r.players.filter(p=>p.total>=level),size=(level-prev)*contributors.length;prev=level;const eligible=contributors.filter(p=>p.inHand&&!p.folded);need(eligible.length,'POT_WITHOUT_OWNER');let winners;
 if(eligible.length===1||uncontested)winners=[eligible[0]];else{need(eligible.every(p=>p.estimate!==null),'MISSING_ESTIMATE');const errors=eligible.map(p=>({p,d:diff(p.estimate,String(h.question.answerValue))})).sort((a,b)=>compare(a.d,b.d));winners=errors.filter(x=>compare(x.d,errors[0].d)===0).map(x=>x.p);}
 const ordered=[];for(let i=1;i<=r.players.length;i++){const seat=(h.dealer+i)%r.players.length;if(winners.some(p=>p.seat===seat))ordered.push(r.players[seat]);}let extra=size%winners.length;const shares=ordered.map(p=>{const chips=Math.floor(size/winners.length)+(extra-->0?1:0);p.stack+=chips;return {seat:p.seat,chips};});pots.push({size,eligible:eligible.map(p=>p.seat),shares});
 }
 const revealed=uncontested?[]:[...new Set(pots.filter(p=>p.eligible.length>1).flatMap(p=>p.eligible))].map(seat=>({seat,estimate:r.players[seat].estimate}));
 h.result={id:`settle:${h.id}`,pots,revealed,uncontested};h.stage='result';h.actor=null;r.completed++;for(const p of r.players){p.total=0;p.round=0;p.ready=false;}removeLeavers(r);r.status=living(r).length===1?'finished':'result';if(r.status==='finished')r.winner=living(r)[0].seat;invariant(r);
}
function roundStart(r){const h=r.hand;h.stage='bet';h.actor=next(r,h.phase===0?h.bb:h.dealer,p=>p.inHand&&!p.folded&&p.stack>0&&!p.leaving);for(const p of r.players)p.actedAt=null;advance(r);}
function advance(r){const h=r.hand;if(contenders(r).length===1)return finish(r,true);const m=movable(r);
 // With a lone funded contender, only a pending call/fold is meaningful.
 if(m.length===0||(m.length===1&&m[0].round>=h.target)){h.phase=3;return finish(r);}
 if(m.every(p=>p.actedAt!==null&&p.round===h.target)){if(h.phase===3)return finish(r);h.phase++;h.target=0;h.lastRaise=h.big;for(const p of r.players)p.round=0;return roundStart(r);}
 if(h.actor===null||!m.some(p=>p.seat===h.actor&& (p.actedAt===null||p.round<h.target)))h.actor=next(r,h.actor??h.dealer,p=>m.includes(p)&&(p.actedAt===null||p.round<h.target));need(h.actor!==null,'NO_ACTOR');
}
export function legal(r,seat){const h=r.hand,p=r.players[seat];if(!p||r.status!=='playing'||h.stage!=='bet'||h.actor!==seat)return null;const call=Math.min(p.stack,Math.max(0,h.target-p.round)),max=p.round+p.stack,min=h.target?h.target+h.lastRaise:h.big,raiseRight=p.actedAt===null||h.target-p.actedAt>=h.lastRaise;const opponents=movable(r).filter(x=>x.seat!==seat);return {check:call===0,call,fold:true,min,max,raise:opponents.length>0&&raiseRight&&max>h.target,round:p.round,stack:p.stack};}
export function command(room,seat,action,{data,random=Math.random,now=Date.now()}={}){const r=structuredClone(room),p=r.players[seat];need(p,'UNAUTHORIZED');need(action&&typeof action.type==='string','INVALID_ACTION');need(now<r.expires,'ROOM_EXPIRED');const h=r.hand;
 switch(action.type){
 case 'join':throw Error('INVALID_ACTION');
 case 'ready':need(r.status==='lobby','NOT_LOBBY');p.ready=!!action.value;break;
 case 'preset':need(r.status==='lobby'&&r.host===seat&&PRESETS[action.preset],'FORBIDDEN');r.preset=action.preset;r.players.forEach(p=>p.ready=false);break;
 case 'start':need(r.status==='lobby'&&r.host===seat&&r.players.length>=2&&r.players.every(p=>p.ready),'NOT_READY');r.game=(r.game||0)+1;r.completed=0;r.removed=0;r.initial=PRESETS[r.preset].stack*r.players.length;r.players.forEach(p=>{p.stack=PRESETS[r.preset].stack;p.out=false;p.leaving=false;});handStart(r,data,random);break;
 case 'estimate':activeHand(r);need(h.stage==='estimate'&&p.inHand&&!p.leaving&&p.estimate===null,'ESTIMATE_LOCKED');p.estimate=amount(action.value);if(r.players.filter(p=>p.inHand&&!p.leaving).every(p=>p.estimate!==null))roundStart(r);break;
 case 'bet':{activeHand(r);const l=legal(r,seat);need(l,'NOT_YOUR_TURN');if(action.kind==='fold')p.folded=true;else if(action.kind==='check'){need(l.check,'CANNOT_CHECK');}else if(action.kind==='call'){need(l.call>0,'NOTHING_TO_CALL');pay(p,l.call);}else if(action.kind==='raise'){let target=action.to;need(Number.isSafeInteger(target)&&l.raise&&target>h.target&&target<=l.max&&(target>=l.min||target===l.max),'INVALID_RAISE');const increase=target-h.target;pay(p,target-p.round);h.target=target;if(increase>=h.lastRaise)h.lastRaise=increase;}else throw Error('INVALID_ACTION');p.actedAt=h.target;h.actor=next(r,seat,x=>x.inHand&&!x.folded&&x.stack>0&&!x.leaving&&(x.actedAt===null||x.round<h.target));advance(r);break;}
 case 'pause':activeHand(r);need(!p.out&&!p.leaving,'FORBIDDEN');r.status='paused';h.resume=[];break;
 case 'resume':need(r.status==='paused'&&!p.out&&!p.leaving,'NOT_PAUSED');if(!h.resume.includes(seat))h.resume.push(seat);if(r.players.filter(p=>!p.out&&!p.leaving).every(p=>h.resume.includes(p.seat)))r.status='playing';break;
 case 'next':need(['result','pool'].includes(r.status)&&!p.out&&!p.leaving,'NOT_RESULT');p.ready=true;if(living(r).every(p=>p.ready))handStart(r,data,random,r.status==='pool');break;
 case 'rematch':need(r.status==='finished','NOT_FINISHED');p.ready=true;if(r.players.filter(p=>!p.leaving).every(p=>p.ready)){r.players=r.players.filter(p=>!p.leaving).map((p,i)=>({...p,seat:i,ready:false}));r.status='lobby';r.hand=null;r.host=0;}break;
 case 'report':need(h&&p.inHand&&!h.result&&r.reports.length<100,'INVALID_REPORT');r.reports.push({question:h.question.id,seat,reason:String(action.reason||'unclear').slice(0,200),time:now});break;
 case 'annul':{need(h&&!h.result&&['playing','paused'].includes(r.status)&&p.inHand,'CANNOT_ANNUL');if(!h.annul.includes(seat))h.annul.push(seat);if(r.players.filter(p=>p.inHand&&!p.leaving).every(p=>h.annul.includes(p.seat))){for(const q of r.players){q.stack+=q.total;q.total=0;q.round=0;}r.blocked.push(h.question.id);removeLeavers(r);handStart(r,data,random,false,{dealer:h.dealer,sb:h.sb,bb:h.bb});}break;}
 case 'leave':{const wasPaused=r.status==='paused';need(!p.leaving,'ALREADY_LEFT');p.leaving=true;if(r.status==='lobby'){need(r.players.length>1,'LAST_PLAYER');r.players.splice(seat,1);r.players.forEach((p,i)=>p.seat=i);r.host=0;}else if(['playing','paused'].includes(r.status)&&p.inHand){if(p.stack>0||p.estimate===null)p.folded=true;if(r.status==='paused')r.status='playing';if(contenders(r).length===1)finish(r,true);else if(h.stage==='estimate'){if(r.players.filter(x=>x.inHand&&!x.leaving).every(x=>x.estimate!==null))roundStart(r);}else advance(r);if(wasPaused&&r.status==='playing')r.status='paused';}else{r.removed+=p.stack;p.stack=0;p.out=true;}break;}
 default:throw Error('INVALID_ACTION');}
 r.updated=now;r.expires=now+604800000;if(r.initial)invariant(r);return r;}
export function join(room,{name,hash,now=Date.now()}){const r=structuredClone(room);need(r.status==='lobby'&&r.players.length<8,'ROOM_FULL_OR_STARTED');name=validName(name);need(!r.players.some(p=>p.name.toLowerCase()===name.toLowerCase()),'NAME_TAKEN');r.players.push({seat:r.players.length,name,hash,ready:false,stack:0});r.updated=now;r.expires=now+604800000;return r;}
export function invariant(r){if(!r.initial)return;need(r.players.every(p=>Number.isSafeInteger(p.stack)&&p.stack>=0&&Number.isSafeInteger(p.total)&&p.total>=0),'CHIP_INVARIANT');need(r.players.reduce((n,p)=>n+p.stack+p.total,0)+r.removed===r.initial,'CHIP_INVARIANT');}
export function view(r,seat,images={},precision={}){const p=r.players[seat];need(p,'UNAUTHORIZED');const h=r.hand;let question=null;if(h){const q=h.question;question={id:q.id,category:q.category,question:q.question,unit:q.unit,precision:precision[q.id]??null,context:q.questionContext,image:images[q.id]||null};if(h.phase>=1)question.hint1=q.hint1;if(h.phase>=2)question.hint2=q.hint2;if(h.phase>=3&&!h.result?.uncontested){question.answer=q.answerValue;question.explanation=q.answerExplanation;}}
 return {id:r.id,revision:r.revision,status:r.status,preset:r.preset,host:r.host,seat,expires:r.expires,completed:r.completed,winner:r.winner??null,players:r.players.map(x=>({seat:x.seat,name:x.name,stack:x.stack,round:x.round||0,total:x.total||0,ready:x.ready,out:!!x.out,folded:!!x.folded,leaving:!!x.leaving,submitted:x.estimate!==null&&x.estimate!==undefined})),ownEstimate:p.estimate??null,hand:h?{id:h.id,phase:h.phase,stage:h.stage,actor:h.actor,dealer:h.dealer,sb:h.sb,bb:h.bb,small:h.small,big:h.big,pot:r.players.reduce((n,p)=>n+(p.total||0),0),question,result:h.result,annul:h.annul,resume:h.resume}:null,legal:legal(r,seat)};}
