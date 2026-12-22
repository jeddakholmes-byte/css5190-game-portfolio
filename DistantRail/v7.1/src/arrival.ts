// A cutaway elevation of the rail and its moving field of view.
export function signal(day,rooms,ids,tr,events){
 const risk=ids.find(id=>events[id-1].risk)
 const first=risk||ids[0],where=first?rooms[events[first-1].zone]:''
 const heading=day?tr('自动巡看 · '+ids.length+' 处变化','Auto scan · '+ids.length+' changes'):tr('首次连接 · 妈妈已同意','First connection · Mum agreed')
 const detail=day?tr((risk?'请先确认安全  /  ':'建议先看  /  ')+where,(risk?'Check first  /  ':'Start in  /  ')+where):tr('七间屋各拍一张，供相机比对','Save one view of each room')
 return `<div class="railCard">
 <svg viewBox="0 0 500 168" fill="none" aria-hidden="true">
 <defs><linearGradient id="cone" x2="0" y2="1"><stop stop-color="#fbd198" stop-opacity=".68"/><stop offset="1" stop-color="#ffbe84" stop-opacity=".12"/></linearGradient><pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" stroke="#fbdbaf" opacity=".09"/></pattern></defs>
 <path d="M0 0H500V168H0Z" fill="url(#grid)"/>
 <g stroke="#b3c3af" stroke-width="1.6" stroke-linejoin="round">
 <path d="M19 150H481M19 25H481M19 19V150M481 19V150M178 61V150M350 61V150M59 66H127V108H59ZM93 66V108M59 87H127M54 110H132"/>
 <path d="M39 145V121Q39 113 49 113H138Q148 113 148 122V145ZM51 130H136M51 144V150M135 144V150M56 118H85V129H56ZM99 118H129V129H99Z" fill="#465e52"/>
 <path d="M206 123H321V128H206ZM214 128V150M313 128V150M228 123V91H298V123M228 100H298M239 94H244M280 94H285M203 149H324"/>
 <path d="M363 149V125H467V149ZM366 125V114Q366 110 376 110H388Q400 110 400 115V125M397 120Q400 110 413 110H454Q465 110 465 125M364 127V101M467 127V98M416 110V136H460V114" fill="#435349"/>
 <path d="M36 38H463M36 43H463M67 25V38M166 25V38M335 25V38M435 25V38" stroke="#f3d699"/>
 </g>
 <g class="carriage"><path d="M-5 64L-74 149H74L5 64" fill="url(#cone)"/><rect x="-20" y="36" width="40" height="10" rx="3" fill="#bd9c66"/><path d="M0 45V54" stroke="#c5c4aa" stroke-width="6"/><rect x="-15" y="50" width="30" height="20" rx="4" fill="#eee0ba"/><circle cy="60" r="7" fill="#26362f"/><circle cy="60" r="3" fill="#a9cfc7"/><circle cx="11" cy="54" r="1.7" fill="#a4402c"/></g>
 <g transform="translate(251 82)" stroke="#f9916e"><circle r="9" class="pulse"/><circle r="4" fill="#f9916e"/></g>
 </svg><div><strong>${heading}</strong><span>${detail}</span></div></div>`
}
