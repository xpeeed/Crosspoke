import fs from 'node:fs';
export function composeClient(){const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8');const module=read('table-view.mjs').replaceAll('export ','');return read('client.html').replace('/* TABLE_CSS */',read('table.css')).replace('/* TABLE_MODULE */',`const Table=(()=>{${module}\nreturn {ContentPager,renderTable,TurnIndicator};})();`);}
