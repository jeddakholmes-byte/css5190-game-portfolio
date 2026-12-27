// A row names only the physical difference. These captions stay hidden until a successful exposure.
import {answers} from './calls.ts'
const catalog=[
`沙发上搁着一把收好的伞|Folded umbrella on the sofa|I put it down for a moment and lost it.
门前放着两只旅行箱|Two cases by the front door|I want to go home to South Street. When did we move?
茶几上有拆开的药板和散落的药片|Loose tablets next to an open blister pack|The phone rang. I left them there for Ning to check.
沙发上方的画歪了|The picture over the sofa is crooked|I knocked it while dusting. Help me straighten it later.
门槛边落着两张相似的留言|Two notes at the threshold|I forgot I had already written one.
沙发上堆了一摞衣服|Clothes piled on the sofa|I found the jumper you wore as a boy.
客厅里多了一把餐椅|A dining chair in the lounge|We can watch TV together when you get home.
入户门的钩子上挂了一串钥匙|A set of keys on the front door hook|Last time I lost them in a coat pocket. Now I use the hook.`,
`冰箱隔层上放着皮鞋|Shoes on the fridge shelf|I was carrying them when I put the groceries away.
桌上有四副碗筷|Four places at the table|Your dad likes the seat by the window.
汤锅一直冒着热气|Steam rising from the soup pot|The phone rang and I lost track of the soup. Call Ning.
微波炉顶上搁着铁饭盒|Lunch tin on top of the microwave|I set it down while packing your lunch and forgot about it.
餐桌的小碟里放了块香皂|Soap on a saucer at the table|I washed the soap dish and carried the saucer to the wrong table.
一把餐椅转向了窗外|A dining chair faces the window|From here I can see the road you take home.
餐桌上留下了清洁剂|Cleaner left on the table|The phone rang while I was wiping the table.
餐椅挪到了厨房的高架下面|Dining chair below a high shelf|I need the sugar on the top shelf. I can wait.`,
`走廊里重复贴了两张“关火”|Two stove reminders in the hall|I had to come back and check last time. Now I can see either one.
鞋柜前散着几页旧日历|Old calendar leaves by the shoes|I saved those pages to keep track of expenses.
鞋柜上摆了三只茶杯|Three cups on the shoe cabinet|I remembered you were still on your way.
走廊里多了两只行李箱|Luggage in the hall|I heard about your trip. I packed for you.
走廊门框边靠着一把伞|Umbrella against the door frame|I meant to pick you up. And here you are on the phone.
门边多了一把椅子|Chair beside the bedroom door|I rest here when I get tired.
日历上压着一张旧合影|Family print pinned over the calendar|Your birthday is written on the back.
换鞋凳上多了个靠垫|Small cushion on the hall bench|Dad always complained that bench was hard.`,
`床头的闹钟被挪到了被子上|Bedside clock moved onto the duvet|I was checking the school alarm again. Half past four.
镜子被布遮住|Cloth over the mirror|I see someone there at night. I sleep better this way.
床上摊着旧工服|Old work jacket on the bed|I cut the patch from a pair of trousers.
衣柜前放了张小凳|Low stool at the wardrobe|I wanted the album on top. The box was too heavy.
被子上摆着叠好的小衣服|Children’s clothes on the duvet|That jumper was yours. The collar is worn.
枕头挪到了床尾|A pillow at the foot of the bed|Dad liked to nap this way round.
床尾多了一只箱子|A suitcase at the foot of the bed|Dad wanted to go to the coast when he retired.
床头墙上多了两张夜灯提示|Notes about the bedside light|Sometimes I wake up unsure which side the switch is on.`,
`滚筒里有皮鞋|Shoes in the washer|That explains the banging. I’ll wait for Ning.
浴缸的水漫到了地上|A puddle beside the tub|I’ll wait outside. It’s slippery.
马桶里塞满了纸|Paper filling the toilet|I’ll leave it for somebody to check.
洗衣机上放着定时器|Timer on the washer|The bell reminds me to hang the wash up.
浴缸置物板上留着茶杯|Tea cup left on a bath bridge|I was looking for towels while clearing the cups.
淋浴杆上挂了条手巾|Hand towel left by the shower|I checked the basin twice. I hung it here after my shower.
浴室门口有一串湿鞋印|Wet shoe prints towards the bathroom door|I spilled some water and forgot what I went to get.
浴垫歪到了门口|The bath mat has shifted towards the door|I moved it so it’s by the door.`,
`桌上有一把系红绳的钥匙|A key with a red cord|You lost your key and waited outside till dark.
椅子旁多了一只箱子|A suitcase by the stool|I put both your school certificates in there.
书桌的闹钟旁压着接人的字条|An after-school reminder by a clock|You were always first out of school.
书桌上多了两只饭碗|Two bowls on the desk|You have to eat too, even when you’re busy.
书桌上散着几张写过的地址条|Address slips scattered across the desk|The letter came back. I used our old address again.
书桌上多了一张母子合影|A portrait of Mum and her son|Ning took it last time she was home.
书桌上放着一件旧工服|A jacket on the desk|There’s a note from Dad in the pocket.
墙边多了一盆绿植|A new plant by the wall|Your sister gave it to me. Two new leaves already.`,
`缝纫机旁有件打补丁的工服|A patched jacket by the machine|Dad carried you on his right. That cuff wore out first.
缝纫机旁放了定时器|Timer beside the sewing machine|Time to rest. No more late nights sewing.
缝纫桌上有一把旧钥匙|A key on the sewing table|I’ll give it a stronger cord.
缝纫凳挪到了过道里|The sewing stool blocks the passage|I went to thread a needle in better light and left it there.
缝纫机罩上了防尘布|A dust cover over the machine|We always covered it at closing time. I went looking for the shop key.
桌上有一碟饼干|Biscuits by the spools|Take two after work. Don’t go hungry.
地板上堆着布料|Fabric piled on the floor|Offcuts from your school uniform.
缝纫机上方的留言板歪了|The sewing room noticeboard is tilted|I nudged it taking down a pattern.`
]
export const events=catalog.flatMap((block,zone)=>block.split('\n').map((row,kind)=>{
 const id=zone*8+kind+1
 const [zh,en,replyEn]=row.split('|')
 return {id,zone,kind,zh,en,reply:answers[id-1],replyEn,risk:[3,9,11,13,15,16,28,33,34,35,39,40,52,55].includes(id)}
}))
// A particular family possession can only be in one place on a given day.
export const exclusive=[[1,21],[2,20,31,42],[8,41,51],[25,36,43,50],[27,47,49],[6,29],[9,33]]
export function schedule(seen=new Set()){
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const queues=Array.from({length:7},(_,z)=>shuffle(events.filter(x=>x.zone===z).map(x=>x.id)).sort((a,b)=>Number(seen.has(a))-Number(seen.has(b))))
 const plan=[[]],freq=Array(7).fill(0)
 for(let size of [3,3,4,4,4,5,5]){
 let rooms=shuffle([0,1,2,3,4,5,6]).sort((a,b)=>freq[a]-freq[b]).slice(0,size)
 let today=[]
 for(const z of rooms){
  const queue=queues[z]
  const index=queue.findIndex(id=>!exclusive.some(set=>set.includes(id)&&today.some(n=>set.includes(n))))
  if(index<0)throw Error('No compatible item in room '+z)
  today.push(queue.splice(index,1)[0]);freq[z]++
 }
 plan.push(today)
 }
 return plan
}
