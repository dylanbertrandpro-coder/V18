import {schedule,changeEvent} from './events.mjs'
import '../public/rules.js'
import {day} from './storage.mjs'
const shift=(date,n)=>new Date(Date.parse(date+'T12:00Z')+n*86400000).toISOString().slice(0,10)
const values=Object.values
export function purge(db,date){
 const limit=shift(date,-89)
 for(const u of values(db.users)){
  for(const d in u.usage)if(d<limit)delete u.usage[d]
  if(u.last&&day(u.last)<limit)delete u.last
 }
 if(db.audit)db.audit=db.audit.filter(x=>day(x.at)>=limit)
}
export function activity(u,a,date,now=Date.now()){
 if(a.op==='privacy'){
  if(a.optIn===true){u.optIn??=date}
  else {delete u.usage;delete u.last;delete u.optIn;delete u.paused}
 }
 if(!u.optIn||u.blocked)return
 if(a.op==='pause17'){if(u.last&&!u.paused&&now-u.last<=90000&&u.usage?.[date]){u.usage[date].seconds+=Math.max(0,Math.round((now-u.last)/1000));u.last=now}u.paused=true;return}
 if(!a.active)return
 const gap=now-(u.last||0)
 if(!u.paused&&gap<15000)return
 const rows=u.usage??={}
 const slot=rows[date]??={seconds:0,visits:0}
 if(u.paused||!u.last||gap>90000||day(u.last)!==date){
  slot.visits++
  const hr=Number(new Date(now).toLocaleString('fr-FR',{timeZone:'Europe/Paris',hour:'2-digit',hourCycle:'h23'}))
  const slots=slot.hours??=[0,0,0,0,0,0]
  slots[Math.floor(hr/4)]++
 }
 else slot.seconds+=Math.round(gap/1000)
 delete u.paused;u.last=now
}
export function remove(db,id){
 for(const p of values(db.users))for(const k of ['requests','friends'])p[k]=p[k].filter(i=>i!==id)
 for(const [key,g] of Object.entries(db.groups)){
  delete g.members[id]
  for(const m in g.history)g.history[m]=g.history[m].filter(([i])=>i!==id)
  if(!Object.keys(g.members).length)delete db.groups[key]
 }
 for(const k in db.rooms15)if(k.split(':').includes(id))delete db.rooms15[k]
 delete db.users[id]
}
export function manage(db,a,now=Date.now()){
 const {op,id}=a
 if(op==='saveEvent'||op==='removeEvent')changeEvent(db,a)
 else if(op==='settings'){
  if(typeof a.signup!=='boolean'||typeof a.leagues!=='boolean'||typeof a.notice!=='string'||a.notice.length>130)throw Error('Réglages invalides')
  db.options={signup:a.signup,leagues:a.leagues,notice:a.notice.trim()}
  if(a.rules){
   db.options.rules={}
   for(const k of Object.keys(Object.assign({},...Object.values(globalThis.catalog18))))if(typeof a.rules[k]==='boolean')db.options.rules[k]=a.rules[k]
  }
 }else if(op==='reset18'){
  const d=a.date
  if(a.confirm!=='EFFACER'||!['usage','scores','both'].includes(a.scope)||!(d==='*'||(/^\d{4}-\d\d-\d\d$/.test(d)&&day(Date.parse(d))===d))||!(id==='*'||Object.hasOwn(db.users,id)))throw Error('Sélection invalide')
  for(const u of values(db.users)){
   if(id!=='*'&&u.id!==id)continue
   if(a.scope!=='scores'){
    if(d==='*')delete u.usage
    else if(u.usage)delete u.usage[d]
    if(d==='*'||(u.last&&day(u.last)===d)){delete u.last;delete u.paused}
   }
   if(a.scope==='usage')continue
   u.epoch=(u.epoch||0)+1
   const deleted=d==='*'?u.days:{[d]:u.days[d]||0}
   for(const g of values(db.groups))if(g.members[u.id]){
    for(const [m,rows] of Object.entries(g.history||{})){
     for(const row of rows)if(row[0]===u.id){
      if(d==='*')row[1]=0
      else if(d.startsWith(m)&&d>=g.members[u.id])row[1]=Math.max(0,row[1]-deleted[d])
     }
     rows.sort((a,b)=>b[1]-a[1])
    }
   }
   if(d==='*'){u.days={};u.cutoff=u.epoch;u.resets={}}
   else{delete u.days[d];(u.resets??={})[d]=u.epoch}
  }
 }else{
  const u=db.users[id]
  if(typeof id!=='string'||!Object.hasOwn(db.users,id)||!u||a.name!==u.name)throw Error('Actualise la liste')
  if(op==='suspend')u.blocked=true
  else if(op==='restore')delete u.blocked
  else if(op==='erase'&&a.confirm===u.name&&u.blocked)remove(db,id)
  else throw Error('Action refusée')
 }
 db.audit=[{op,at:now,...(op!=='settings'&&op!=='erase'?{id}:{})},...(db.audit||[]).filter(x=>op!=='erase'||x.id!==id)].slice(0,100)
}
export function dashboard(db,now=Date.now()){
 const date=day(now),limit=shift(date,-89),groups=values(db.groups)
 const rows=values(db.users).map(u=>{
  const activity=u.optIn?Object.entries(u.usage||{}).filter(([d])=>d>=limit&&d<=date).map(([d,v])=>[d,v.seconds,v.visits]):[]
  return {id:u.id,name:u.name,since:u.since,paused:!!u.paused,blocked:!!u.blocked,friends:u.friends.length,groups:groups.filter(g=>g.members[u.id]).length,activity,tracked:!!u.optIn,last:u.optIn&&u.last&&day(u.last)>=limit?u.last:null,optIn:u.optIn}
 })
 const hours={}
 for(const u of values(db.users))if(u.optIn)for(const [d,slot] of Object.entries(u.usage||{}))if(d>=limit&&slot.hours){
  const r=hours[d]??=[0,0,0,0,0,0]
  slot.hours.forEach((v,i)=>r[i]+=v)
 }
 const engagement={}
 for(const period of [7,30,90]){
  const start=shift(date,1-period)
  const participants=rows.filter(r=>r.activity.some(([d])=>d>=start))
  if(participants.length<10)continue
  const counts={}
  for(const u of values(db.users))if(u.optIn)for(const [d,slot] of Object.entries(u.usage||{}))if(d>=start&&d<=date){
   for(const [k,v] of Object.entries(slot.events||{}))counts[k]=(counts[k]||0)+v
  }
  engagement[period]=counts
 }
 return {events18:schedule(db),date,now,rows,hours,engagement,leagues:groups.length,options:db.options||{signup:true,leagues:true,notice:''},audit:(db.audit||[]).filter(x=>day(x.at)>=limit)}
}
