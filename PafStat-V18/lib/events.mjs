import {randomUUID} from 'node:crypto'
const first={id:'launch',title:'La soirée Minuit',body:'Pour le lancement de PafStat, le dress code de janvier est violet et or. Essaie la tenue Minuit et personnalise ton avatar pour la première saison.',start:'2027-01-01',end:'2027-01-31',published:true,outfit:6}
export const schedule=db=>db.events18??[first]
export const active=(db,d)=>schedule(db).filter(e=>e.published&&e.start<=d&&d<=e.end).sort((a,b)=>b.start.localeCompare(a.start))
export function changeEvent(db,a){
 const list=structuredClone(schedule(db)),i=list.findIndex(e=>e.id===a.id)
 if(a.id&&i<0)throw Error('Événement introuvable')
 if(a.op==='removeEvent'){
  if(i<0||a.confirm!==list[i].title)throw Error('Confirmation incorrecte')
  list.splice(i,1)
 }else{
  const {title,body,start,end,published,outfit}=a
  const valid=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&new Date(d).toISOString().slice(0,10)===d
  if(typeof title!=='string'||!title.trim()||title.length>60||typeof body!=='string'||!body.trim()||body.length>400||!valid(start)||!valid(end)||start>end||typeof published!=='boolean'||!Number.isInteger(outfit)||outfit<0||outfit>12)throw Error('Événement invalide')
  if(i<0&&list.length>=100)throw Error('Limite de 100 événements')
  list[i<0?list.length:i]={id:a.id||randomUUID(),title:title.trim(),body:body.trim(),start,end,published,outfit}
 }
 db.events18=list
}
