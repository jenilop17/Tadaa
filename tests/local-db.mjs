import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
export function makeDb(){
 const db=new DatabaseSync(":memory:");
 db.exec(readFileSync(new URL("../drizzle/0000_orders.sql",import.meta.url),"utf8").replaceAll("--> statement-breakpoint",""));
 return {prepare(sql){let params=[];return {bind(...args){params=args;return this},async first(){return db.prepare(sql).get(...params)||null},async all(){return {results:db.prepare(sql).all(...params)}},async run(){const result=db.prepare(sql).run(...params);return {meta:{changes:Number(result.changes)}}}}}};
}
