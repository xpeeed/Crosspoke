import {newRoom,join,command,view,need} from './engine.mjs';
import {validRaiseTarget} from './chips.mjs';
// Simple test policies: only the supplied seat projection enters decision making.
export const BOT_STYLES=['cautious','balanced','bold'];
export const isSolo=r=>r?.schema===2&&r.mode==='solo-test'&&r.botVersion===1;
export function assertRoomVersion(r){need((r.schema===1&&!r.mode&&!r.players.some(p=>p.bot))||(isSolo(r)&&r.botOwner===0&&!r.players[0]?.bot&&r.players.slice(1).every(p=>p.bot)),'VERSION_UNSUPPORTED');}
export function newBotRoom({botCount=3,seed=1,...options}){need(Number.isInteger(botCount)&&botCount>=1&&botCount<=7,'INVALID_BOT_COUNT');let r=newRoom(options);for(let i=1;i<=botCount;i++){r=join(r,{name:'Testbot '+i,hash:'bot:'+r.id+':'+i,now:options.now});r.players[i].bot=true;r.players[i].botStyle=BOT_STYLES[(i-1)%3];r.players[i].ready=true;}r.schema=2;r.mode='solo-test';r.botVersion=1;r.botOwner=0;r.botState={seed:seed>>>0,counter:0,pending:null,consent:null,stopped:false};return r;}
export function seededDraw(seed,index){let x=(seed+Math.imul(index+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296;}
export function estimateFor(q,random){const u=String(q.unit||'').toLowerCase(),t=String(q.question||'').toLowerCase();let low=1,high=200,log=false;
 if(/in welchem jahr|welches jahr|in welchem kalenderjahr|jahr.*(geboren|erstmals|veröffentlicht|eröffnet)/.test(t)){low=1950;high=2025;}
 else if(/prozent|%/.test(u)){low=0;high=100;}
 else if(/jahr/.test(u)){high=120;}
 else if(/sekunde/.test(u)){high=300;}
 else if(/minute/.test(u)){high=180;}
 else if(/stunde/.test(u)){high=48;}
 else if(/tag/.test(u)){high=366;}
 else if(/millimeter|^mm$/.test(u)){high=100;}
 else if(/zentimeter|^cm$/.test(u)){high=250;}
 else if(/kilometer|^km$/.test(u)){high=10000;}
 else if(/meter|^m$/.test(u)){high=500;}
 else if(/kilogramm|^kg$|liter/.test(u)){low=.1;high=1000;log=true;}
 else if(/gramm|^g$/.test(u)){high=1000;}
 else if(/euro|€/.test(u)){high=200;}
 else if(/grad|celsius|°/.test(u)){low=-20;high=100;}
 if(/negative|unter null|unter dem meeresspiegel/.test(t)){low=-100;high=0;log=false;}
 const n=log?Math.exp(Math.log(low)+random()*(Math.log(high)-Math.log(low))):low+random()*(high-low);
 const precision=Number.isInteger(q.precision)?Math.min(9,Math.max(0,q.precision)):0;const text=n.toFixed(precision);return Number(text)===0?'0':text;
}
export function decideBot(v,style='balanced',random=Math.random){const me=v.players.find(p=>p.seat===v.seat);if(!me||me.out||me.leaving||v.status!=='playing')return null;if(v.hand?.stage==='estimate'&&v.ownEstimate===null&&!me.submitted)return {type:'estimate',value:estimateFor(v.hand.question,random)};
 const l=v.legal;if(!l)return null;const idx=Math.max(0,BOT_STYLES.indexOf(style));const weights=l.check?[[.90,0,.10],[.75,0,.25],[.60,0,.40]][idx]:l.call<=l.stack*.1?[[.65,.25,.10],[.70,.15,.15],[.60,.10,.30]][idx]:[[.35,.60,.05],[.50,.40,.10],[.55,.25,.20]][idx];
 const unit=l.unit||1,min=Math.ceil(l.min/unit)*unit,big=v.hand.big||unit;const targets=[...new Set([min,min+big,min+2*big])].filter(to=>validRaiseTarget(to,l));const canRaise=l.raise&&(targets.length||validRaiseTarget(l.max,l));const roll=random(),raise=canRaise?weights[2]:0,fold=weights[1];
 if(roll<fold)return {type:'bet',kind:'fold'};
 if(roll>=1-raise){const to=targets.length?(random()<.05&&validRaiseTarget(l.max,l)?l.max:targets[Math.min(targets.length-1,Math.floor(random()*targets.length))]):l.max;return {type:'bet',kind:'raise',to};}
 return {type:'bet',kind:l.check?'check':'call'};
}
function applySolo(r,seat,action,options,policy=false){let counter=r.botState.counter;const random=()=>seededDraw(r.botState.seed,counter++);if(policy)action=decideBot(view(r,seat,options.images||{},options.precision||{}),r.players[seat].botStyle,random);need(action,'BOT_ACTION_UNAVAILABLE');const next=command(r,seat,action,{...options,random});next.botState.counter=counter;return next;}
function taskFor(r){if(!isSolo(r)||r.botState.stopped||r.players[r.botOwner].leaving)return null;const bots=r.players.filter(p=>p.bot&&!p.leaving),h=r.hand,c=r.botState.consent;
 if(r.status==='lobby'){const p=bots.find(p=>!p.ready);return p?{seat:p.seat,action:{type:'ready',value:true}}:null;}
 if(c&&c.hand===h?.id){let p;if(c.kind==='resume'&&r.status==='paused')p=bots.find(p=>!p.out&&!h.resume.includes(p.seat));else if(c.kind==='annul'&&['playing','paused'].includes(r.status)&&!h.result)p=bots.find(p=>p.inHand&&!h.annul.includes(p.seat));else if(c.kind==='next'&&['result','pool'].includes(r.status))p=bots.find(p=>!p.out&&!p.ready);else if(c.kind==='rematch'&&r.status==='finished')p=bots.find(p=>!p.ready);if(p)return {seat:p.seat,action:{type:c.kind}};}
 if(r.status!=='playing'||h?.result)return null;
 if(h.stage==='estimate'){const p=bots.find(p=>p.inHand&&!p.out&&p.estimate===null);return p?{seat:p.seat,kind:'estimate'}:null;}
 const p=r.players[h.actor];return p?.bot&&!p.out&&!p.folded&&p.stack>0?{seat:p.seat,kind:'bet'}:null;
}
function taskKey(r,t){return JSON.stringify([r.game,r.hand?.id,r.status,r.hand?.stage,r.hand?.phase,r.hand?.actor,r.hand?.target,r.hand?.lastRaise,t]);}
export function planSolo(room,now=Date.now()){if(!isSolo(room))return room;const r=structuredClone(room),task=taskFor(r);if(!task){r.botState.pending=null;return r;}const key=taskKey(r,task);if(r.botState.pending?.key!==key)r.botState.pending={key,task,due:now+1000};return r;}
export function soloCommand(room,seat,action,options={}){need(isSolo(room)&&seat===room.botOwner&&!room.players[seat].bot&&!room.players[seat].leaving,'FORBIDDEN');let r=room;const before=r.hand?.id;
 if(action.type==='start'&&!r.players[seat].ready)r=applySolo(r,seat,{type:'ready',value:true},options);
 r=applySolo(r,seat,action,options);if(['next','resume','annul','rematch'].includes(action.type))r.botState.consent={kind:action.type,hand:before};else if(action.type==='pause')r.botState.consent=null;
 if(action.type==='leave'){r.botState.stopped=true;r.botState.consent=null;r.botState.pending=null;}return planSolo(r,options.now??Date.now());}
export function advanceSolo(room,options={}){if(!isSolo(room))return room;const now=options.now??Date.now(),r=planSolo(room,now),pending=r.botState.pending;if(!pending||now<pending.due)return r;const task=taskFor(r);if(!task||taskKey(r,task)!==pending.key)return planSolo(r,now);return planSolo(applySolo(r,task.seat,task.action,options,!task.action),now);}
