import {day,transact,backend} from '../../lib/storage.mjs'
import {purge} from '../../lib/metrics.mjs'
export default async function cleanup(){
 if(backend()!=='migration')await transact(db=>purge(db,day()))
}
export const config={schedule:'15 0 * * *'}
