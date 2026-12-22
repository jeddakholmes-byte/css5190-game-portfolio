// The clock inside the house and the countdown have separate meanings.
export const starts=[8*60+12,10*60+23,16*60+30,12*60+45,17*60+8,14*60+15,18*60+27,16*60+55]
export const houseSeconds=(day,elapsed)=>(starts[day]*60+Math.floor(elapsed))%86400
export function stamp(day,elapsed,short=false){
 const s=houseSeconds(day,elapsed)
 return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].slice(0,short?2:3).map(v=>String(v).padStart(2,'0')).join(':')
}
