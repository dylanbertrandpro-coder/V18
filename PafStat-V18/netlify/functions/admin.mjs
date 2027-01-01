import {getStore} from '@netlify/blobs'
import {createHash,timingSafeEqual,randomBytes} from 'node:crypto'
import {backend,migrate,transact} from '../../lib/storage.mjs'
import {dashboard,manage} from '../../lib/metrics.mjs'
import {initial} from '../../lib/owner.mjs'
const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}})
export const hash=s=>createHash('sha256').update(s).digest('hex')
const equal=(a,b)=>typeof b==='string'&&/^[a-f0-9]{64}$/.test(b)&&timingSafeEqual(Buffer.from(a),Buffer.from(b))
const clean=s=>typeof s==='string'?s.toUpperCase().replace(/[-\s]/g,'').replace(/^PAF/,''):''
const valid=s=>/^[A-F0-9]{40}$/.test(s)
const denied=()=>reply({error:'Code incorrect ou session expirée.'},403)
export async function endpoint(req,store,run=transact,seed=initial,now=Date.now()){
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return reply({},405)
 if(req.headers.has('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return denied()
 let a
 try{
  const raw=await req.text()
  if(raw.length>2200)return reply({},413)
  a=JSON.parse(raw)
  if(!a||typeof a.op!=='string')return reply({},400)
 }catch{return reply({},400)}
 try{
  const saved=await store.getWithMetadata('owner-v1',{type:'json'})
  const profile=saved?saved.data:{name:'Propriétaire',digest:seed}
  async function save(next){
   const r=await store.setJSON('owner-v1',next,saved?{onlyIfMatch:saved.etag}:{onlyIfNew:true})
   if(!r.modified)throw Error('Conflit')
  }
  if(a.op==='login'){
   const code=clean(a.code)
   if(!valid(code)||!equal(hash(code),profile.digest))return denied()
   const token=randomBytes(32).toString('hex')
   await save({...profile,session:hash(token),expires:now+1800000})
   return reply({token})
  }
  const token=req.headers.get('authorization')?.match(/^Bearer ([0-9a-f]{64})$/)?.[1]
  if(!token||!saved||!(profile.expires>now)||!equal(hash(token),profile.session))return denied()
  if(a.op==='logout'||a.op==='rotate'){
   if(a.op==='rotate'){
    const next=clean(a.next)
    if(!equal(hash(clean(a.current)),profile.digest)||!valid(next)||equal(hash(next),profile.digest))return reply({error:'Vérifie ton code actuel.'},400)
    profile.digest=hash(next)
   }
   await save({name:'Propriétaire',digest:profile.digest})
   return reply({ok:true})
  }
  if(a.op==='migrate')return reply(await migrate(a.expected))
  if(!['list','settings','suspend','restore','erase','reset18','saveEvent','removeEvent'].includes(a.op))return reply({error:'Opération inconnue'},400)
  const result=await run(db=>{
   if(a.op!=='list')manage(db,a)
   return dashboard(db)
  },a.op==='list')
  return reply({...result,storage:backend(),owner:profile.name})
 }catch{return reply({error:'Service indisponible ou modification refusée. Réessaie dans un instant.'},409)}
}
export default async function handle(req){
 if(new URL(req.url).origin!=='https://jolly-stroopwafel-e3fd52.netlify.app')return reply({error:'Utilise l’adresse de production de PafStat.'},403)
 return endpoint(req,getStore({name:'pafstat-admin',region:'eu-central-1',consistency:'strong'}))
}
