import test from 'node:test'
import assert from 'node:assert/strict'
import {act} from '../netlify/functions/social.mjs'
test('Codes courts, anciens liens et identifiants de ligue',()=>{
 const db={users:{},groups:{}}
 const go=(i,op='sync',code)=>act(db,{op,token:String(i).repeat(64),name:'Test'+i,code,protocol:2},'2026-12-31')
 const a=go(1,'start'),b=go(2,'start'),c=go(3,'start')
 const g=go(1,'create').groups[0].code
 delete db.users[a.id].friendCode
 const short=go(1).friendCode
 assert.match(short,/^[A-Z]{2}[0-9]{3}$/)
 assert.equal(go(1).friendCode,short)
 assert.equal(new Set([short,b.friendCode,c.friendCode]).size,3)
 go(2,'ask',short.toLowerCase())
 go(3,'ask',a.id)
 assert.equal(go(1).requests.length,2)
 go(1,'accept',b.id)
 assert.deepEqual(go(2).friends,[a.id])
 assert.match(g,/^[A-F0-9]{10}$/)
 assert.equal(go(2,'join',g).groups[0].code,g)
 assert.throws(()=>go(3,'join',short))
})
