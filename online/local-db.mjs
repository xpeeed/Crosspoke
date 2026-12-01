// D1-compatible SQLite adapter for local integration tests, never deployed.
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
export function sqliteDatabase(filename=':memory:'){
 const raw=new DatabaseSync(filename);if(!raw.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='crosspoke_rooms'").get())raw.exec(fs.readFileSync(new URL('./drizzle/0000_crosspoke_online.sql',import.meta.url),'utf8'));
 const wrap=(sql,args=[])=>({bind(...values){return wrap(sql,values)},async first(){return raw.prepare(sql).get(...args)||null},async all(){return {results:raw.prepare(sql).all(...args)}},runSync(){const r=raw.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}}},async run(){return this.runSync()}});
 return {raw,prepare:sql=>wrap(sql),async batch(statements){raw.exec('BEGIN IMMEDIATE');try{let result=[];for(const s of statements)result.push(s.runSync());raw.exec('COMMIT');return result;}catch(e){raw.exec('ROLLBACK');throw e}},close:()=>raw.close()};
}
