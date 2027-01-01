import {getStore} from '@netlify/blobs'
import {createClient} from '@supabase/supabase-js'
export const day=(now=Date.now())=>new Date(now).toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'})
const blobs=()=>getStore({name:'pafstat-social',region:'eu-central-1',consistency:'strong'})
export function backend(){
 const mode=process.env.PAF_STORAGE||'netlify'
 if(!['netlify','migration','supabase'].includes(mode)) throw Error('Mode invalide')
 return mode
}
function table(){
 return createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SECRET_KEY,{auth:{persistSession:false,autoRefreshToken:false}}).from('paf_club')
}
export async function transact(fn,readOnly=false,adapter){
 const mode=backend()
 if(mode==='migration'&&!readOnly)throw Error('Maintenance')
 const pg=mode==='supabase', store=pg?null:adapter??blobs()
 const end=Date.now()+10500
 for(let i=0;i<50&&Date.now()<end;i++){
  if(i)await new Promise(r=>setTimeout(r,Math.random()*Math.min(450,15*2**i)))
  const old=pg?await table().select('revision,state').eq('id',1).single():await store.getWithMetadata('club',{type:'json'})
  if(pg&&(old.error||!old.data?.state?.users))throw Error('Base indisponible')
  const db=pg?old.data.state:old?.data??{users:{},groups:{}}
  const before=JSON.stringify(db),out=fn(db)
  if(readOnly||JSON.stringify(db)===before)return out
  if(pg){
   const {data,error}=await table().update({state:db,revision:old.data.revision+1}).eq('id',1).eq('revision',old.data.revision).select('id')
   if(error)throw error
   if(data.length)return out
  }else if((await store.setJSON('club',db,old?{onlyIfMatch:old.etag}:{onlyIfNew:true})).modified)return out
 }
 throw Error('Conflit')
}
export async function migrate(expected){
 if(backend()!=='migration')throw Error('Mode incorrect')
 const source=blobs()
 const snapshot=await source.getWithMetadata('club',{type:'json'})
 const state=snapshot?.data
 if(!state?.users||!state.groups||Object.keys(state.users).length!==expected||!expected)throw Error('Source incorrecte')
 const {error}=await table().insert({id:1,state,revision:1})
 if(error)throw error
 const {data}=await table().select('state').eq('id',1).single()
 const {isDeepStrictEqual}=await import('node:util')
 if(!isDeepStrictEqual(data?.state,state)||(await source.getWithMetadata('club',{type:'json'}))?.etag!==snapshot.etag)throw Error('Contrôle échoué')
 return {copied:expected}
}
