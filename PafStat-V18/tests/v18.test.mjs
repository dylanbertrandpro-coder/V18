import {test} from 'node:test'
import assert from 'node:assert/strict'
import {randomBytes,randomUUID} from 'node:crypto'
import {setTimeout as wait} from 'node:timers/promises'
import {transact} from '../lib/storage.mjs'
import {manage,dashboard} from '../lib/metrics.mjs'
import {act} from '../netlify/functions/social.mjs'
const token=()=>randomBytes(32).toString('hex')
const date='2027-01-01',y='2026-12-31'
test('35 inscriptions simultanées sur stockage simulé avec écritures conditionnelles',async()=>{
 let db,etag=0,collisions=0
 const mock={async getWithMetadata(){await wait(6);return db?{data:structuredClone(db),etag}:null},async setJSON(k,v,opt){
 await wait(7)
 if(opt.onlyIfNew?!!db:opt.onlyIfMatch!==etag){collisions++;return {modified:false}}
 db=v;etag++;return {modified:true}
 }}
 const out=await Promise.all(Array.from({length:35},(_,i)=>{
 const a={op:'start',name:'Test '+i,token:token(),protocol:2}
 return transact(club=>act(club,a,date),false,mock)
 }))
 assert.ok(collisions>0)
 assert.equal(new Set(out.map(r=>r.id)).size,35)
 assert.equal(Object.keys(db.users).length,35)
})
test('Effacement sélectif, retrait du palmarès, protection contre ancien téléphone',()=>{
 const db={users:{},groups:{}},t=token()
 const send=(op,days,epoch=0)=>act(db,{op,token:t,name:'Test',protocol:2,epoch,batch:{id:randomUUID(),base:null,days}},date)
 const {id}=send('start',{[date]:2,[y]:7})
 const u=db.users[id];u.usage={[date]:{seconds:22},[y]:{seconds:6}}
 db.groups.g={members:{[id]:'2026-12-01'},month:'2027-01',history:{'2026-12':[[id,7]]}}
 const cleanup={op:'reset18',id,date:y,scope:'both'}
 assert.throws(()=>manage(db,cleanup))
 manage(db,{...cleanup,confirm:'EFFACER'})
 assert.equal(db.groups.g.history['2026-12'][0][1],0)
 assert.equal(u.usage[y],undefined)
 const r=send('sync',{[y]:7,[date]:3})
 assert.deepEqual(r.people[id].days,{[date]:3})
 assert.equal(send('sync',{[y]:1},r.epoch).people[id].days[y],1)
 manage(db,{...cleanup,confirm:'EFFACER',id:'*',date:'*'})
 assert.deepEqual(send('sync',{[date]:4},r.epoch).people[id].days,{})
 assert.equal(u.usage,undefined)
})
test('Paramètres validés et appliqués aux demandes sociales',()=>{
 const db={users:{},groups:{}},t=token()
 manage(db,{op:'settings',notice:'',signup:true,leagues:true,rules:{shape:false,ask:false,bad:'invalid'}})
 assert.deepEqual(act(db,{op:'config18'},date).rules,{shape:false,ask:false})
 act(db,{op:'start',token:t,name:'Alpha'},date)
 assert.throws(()=>act(db,{op:'ask',token:t},date),/désactivée/)
 assert.equal(dashboard(db).rows.length,1)
})
test('Agenda · brouillon privé, publication, échéance, retrait',()=>{
 const db={users:{},groups:{}},read=d=>act(db,{op:'config18'},d).events18
 assert.equal(read(date)[0].id,'launch')
 const a={op:'saveEvent',title:'Rendez-vous',body:'Essai',published:false,start:'2027-02-01',end:'2027-02-28',outfit:2}
 manage(db,a)
 const id=db.events18.at(-1).id
 assert.equal(read(a.start).length,0)
 assert.throws(()=>manage(db,{...a,id,start:'2027-02-29'}))
 manage(db,{...a,id,published:true})
 assert.equal(read(a.start)[0].title,a.title)
 assert.equal(read(a.end)[0].outfit,2)
 assert.equal(read('2027-03-01').length,0)
 manage(db,{op:'removeEvent',id,confirm:a.title})
 assert.equal(read(a.start).length,0)
})
