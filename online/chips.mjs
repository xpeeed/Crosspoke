// Shared chip values, versioned room rules and pure amount validation.
export const CHIP_VALUES=Object.freeze([
 {value:1000,color:'#E5B94C',ink:'#171b21',pattern:'double'},
 {value:500,color:'#6B46C1',ink:'#ffffff',pattern:'dotted'},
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
export function validRaiseTarget(value,legal){return !!legal?.raise&&Number.isSafeInteger(value)&&value%(legal.unit||1)===0&&value>legal.target&&value<=legal.max&&(value>=legal.min||value===legal.max);}
export function chipMarkup(chip,num,extra=''){return `<span class="poker-chip chip-${chip.value} pattern-${chip.pattern} ${extra}" style="--chip-color:${chip.color};--chip-ink:${chip.ink}">${chip.value===1000?'1000':num(chip.value)}</span>`;}
export function renderChipGroups(value,unit,num){
 const groups=splitChips(value,unit);if(!groups.length)return '';
 const summary=groups.map(c=>`${c.count} × ${num(c.value)}`).join(', ');
 return `<div class="chip-groups" role="img" aria-label="${summary}">${groups.map(c=>`<span class="chip-group" aria-hidden="true"><span class="chip-pile" data-drawn="${Math.min(3,c.count)}">${Array.from({length:Math.min(3,c.count)},(_,i)=>chipMarkup(c,num,`layer-${i}`)).join('')}</span><span class="chip-count">×${num(c.count)}</span></span>`).join('')}</div>`;
}
export function renderChipLegend(num){return `<div class="chip-legend" aria-label="Chipwerte">${[...CHIP_VALUES].reverse().map(c=>chipMarkup(c,num)).join('')}</div>`;}
