// Shared chip values, versioned room rules and pure amount validation.
export const CHIP_VALUES=Object.freeze([
 {value:500,color:'#6B46C1',ink:'#ffffff',pattern:'dotted'},
 {value:200,color:'#245A9B',ink:'#ffffff',pattern:'double'},
 {value:100,color:'#202329',ink:'#ffffff',pattern:'solid'},
 {value:25,color:'#276749',ink:'#ffffff',pattern:'dashed'},
]);
export const LEGACY_CHIP={value:1,color:'#f1f4f3',ink:'#171b21',pattern:'solid'};
export function chipRules(room){
 if(room.chipUnit===undefined&&room.chipRules===undefined)return {unit:1,version:1};
 if(room.chipUnit!==25||room.chipRules!==2)throw Error('VERSION_UNSUPPORTED');
 return {unit:25,version:2};
}
export function splitChips(value,unit=25){
 if(!Number.isSafeInteger(value)||value<0||![1,25].includes(unit)||value%unit)throw Error('INVALID_CHIP_AMOUNT');
 const groups=[];let remaining=value;
 for(const chip of unit===1?[...CHIP_VALUES,LEGACY_CHIP]:CHIP_VALUES){const count=Math.floor(remaining/chip.value);if(count){groups.push({...chip,count});remaining%=chip.value;}}
 return groups;
}
export const START_MIX=Object.freeze({
 Quick:Object.freeze({25:8,100:4,200:2,500:0}),
 Standard:Object.freeze({25:8,100:4,200:2,500:2}),
 'Deep Stack':Object.freeze({25:8,100:4,200:2,500:6}),
});
// Pure projection of the confirmed stack, not a persisted chip inventory.
export function balancedStock(value,preset,unit=25){
 splitChips(value,unit); // Validate exactly the same numerical domain as bets.
 if(!Object.hasOwn(START_MIX,preset))throw Error('UNKNOWN_CHIP_PRESET');
 const counts={...START_MIX[preset]},catalog=unit===1?[...CHIP_VALUES,LEGACY_CHIP]:CHIP_VALUES;
 const base=CHIP_VALUES.reduce((sum,c)=>sum+c.value*counts[c.value],0);
 if(value>=base){for(const c of splitChips(value-base,unit))counts[c.value]=(counts[c.value]||0)+c.count;}
 else {let remove=base-value;const ascending=[...catalog].reverse();
  while(remove>0){const usable=ascending.find(c=>(counts[c.value]||0)>0&&c.value<=remove);
   if(usable){const count=Math.min(counts[usable.value],Math.floor(remove/usable.value));counts[usable.value]-=count;remove-=count*usable.value;continue;}
   const change=ascending.find(c=>(counts[c.value]||0)>0&&c.value>remove);if(!change)throw Error('INVALID_CHIP_AMOUNT');counts[change.value]--;let remainder=change.value;
   for(const c of catalog.filter(c=>c.value<change.value)){const count=Math.floor(remainder/c.value);counts[c.value]=(counts[c.value]||0)+count;remainder%=c.value;}
   if(remainder)throw Error('INVALID_CHIP_AMOUNT');
  }
 }
 return catalog.filter(c=>counts[c.value]>0).map(c=>({...c,count:counts[c.value]}));
}
export function validRaiseTarget(value,legal){return !!legal?.raise&&Number.isSafeInteger(value)&&value%(legal.unit||1)===0&&value>legal.target&&value<=legal.max&&(value>=legal.min||value===legal.max);}
export function chipMarkup(chip,num,extra=''){return `<span class="poker-chip chip-${chip.value} pattern-${chip.pattern} ${extra}" style="--chip-color:${chip.color};--chip-ink:${chip.ink}">${num(chip.value)}</span>`;}
export function renderChipGroups(value,unit,num,preset=null){
 let groups;try{groups=preset===null?splitChips(value,unit):balancedStock(value,preset,unit);}catch{return '<p class="muted chip-fallback">Chipdarstellung nicht verfügbar. Der angezeigte Zahlenwert bleibt maßgeblich.</p>';} if(!groups.length)return '';
 const summary=groups.map(c=>`${c.count} × ${num(c.value)}`).join(', ');
 return `<div class="chip-groups" role="img" aria-label="${summary}">${groups.map(c=>`<span class="chip-group" aria-hidden="true"><span class="chip-pile" data-drawn="${Math.min(3,c.count)}">${Array.from({length:Math.min(3,c.count)},(_,i)=>chipMarkup(c,num,`layer-${i}`)).join('')}</span><span class="chip-count">×${num(c.count)}</span></span>`).join('')}</div>`;
}
export function renderChipLegend(num){return `<div class="chip-legend" aria-label="Chipwerte">${[...CHIP_VALUES].reverse().map(c=>chipMarkup(c,num)).join('')}</div>`;}
