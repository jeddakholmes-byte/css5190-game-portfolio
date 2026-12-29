// A missed call stays in the call log until the player leaves for the day.
// caller, subject, opening, two triples of reply / answer / follow-up, room
export const calls=[
 ['姐','配门禁卡','物业刚贴了通知，下周换门禁。妈家那张卡你还留着吗？',
 '在，跟车钥匙拴一块儿呢。我下周一带过去。','行，我先给妈换。你那张别忘了啊。','你的旧卡周一带来，放鞋柜上就行。',
 '我那张找不着了，帮我补一张吧。','那我一块儿给你补了。领了先放我这儿。','新卡我领了，回头见面给你。',2],
 ['罗姨','取衣服','小远，我是罗姨。你妈昨儿给我打了两回电话，说让我来取裤子。你知道是哪条吗？',
 '罗姨，裤子什么颜色的？我让姐给您找找。','藏青的，裤脚上还缝了道白线。那就麻烦阿宁啦。','罗姨那条裤子找着了，我下班顺路给她送。',
 '罗姨，您先别跑。我晚上问问我妈，再给您回话。','好。我还以为她又开张了呢。你替我问个好。','妈说罗姨那条裤子早取走了。你记得给人回个电话。',6],
 ['姐','校门口','我刚路过咱们小学，门卫说妈上午来过，问现在几点放学。你跟她说一声吧。',
 '我给妈发个语音，跟她说今天不用来接。','嗯，发长点啊。上次你就说了个“到了”，她听了四遍。','你那段语音，妈吃完饭又点开听了一遍。',
 '你拍张校门给我吧，我跟她聊聊以前那家小卖部。','那我把小卖部也拍进去。招牌换了，卖冰棍的还是那个人。','妈一眼就认出那家店，连你赊过两毛钱都记得。',5],
 ['林师傅','临时换班','陈哥，明早我得送孩子去学校。你能帮我看一小时前台吗？九点我就回来。','行，我八点到。你接我中午那会儿，我出去办个事。','行嘞，午饭你慢慢吃，我给你盯着。','中午妈还问你怎么没来喝汤呢。我给你留了一碗。',
 '我明早也走不开。你问问老许，他说想调早班。','好，我这就问。要是能换我自己改班表。','今天是不是又忙得没吃午饭？妈给你留了碗汤。',1],
 ['妈','菜市场','小远，卖鱼的说今天黄鱼好。你礼拜一回来吃饭，是吧？','是啊。妈，先别买，周一我买过来。','你可别买太大的，家里那个锅小。','妈给我列了张单子，黄鱼后头特地写了个“小”字。',
 '妈，礼拜一咱吃饺子吧，我想吃你包的了。','那你来擀皮。你擀得好，中间厚，边上薄。','妈让我找擀面杖。周一你可别临时又加班啊。',1],
 ['姐','窗户漏风','妈说昨晚风吹得窗户直响。我试了下，卧室这扇扣不上了。楼下师傅说下午能来。','那就请他今天来吧。修完多少钱，我转给你。','不用转，修完再说。我在这儿等他。','窗扣换好了。师傅把另外几扇也紧了紧。',
 '老许下班顺路。我请他来看看，你拍张窗扣的照片给我。','发过去了。你看这张清楚吗？','老许说不用换，调了下位置就扣住了。你替我谢谢他。',3],
 ['罗姨','老照片','你姐说你在找裁缝铺的老照片。我这儿有一张，背面还写了字，要不要？','要啊，罗姨。您帮我把背面也拍一下。','好。你爸那个字，估计也就你妈认得。','罗姨发的照片背后写着开张那天的日子。妈说字是爸写的。',
 '帮我留着吧，罗姨。我明天过去，顺便陪您聊聊。','那我把相册也找出来，有好几张你小时候的。','罗姨把相册都翻出来了，你记得去一趟。',6],
 ['姐','晚饭','刚从妈那儿出来。她非把我那副碗筷也摆上。你到哪儿了？','马上交班。你去吃你的，我跟她说。','那我先走了。汤在锅里，回来记得热一下。','姐发来一张饭馆门口的照片。她说，终于赶上了。',
 '你先去吧。吃完要是还早，过来一块儿坐会儿？','行。你给我留个门，我买点橘子上来。','姐发消息说在楼下了，问我要不要再带点牛奶。',0]
]
export const callers=['Ning','Aunt Luo','Ning','Lin','Mum','Ning','Aunt Luo','Ning']
const english=[
 ['Entry card','They’re changing the locks. Do you have your card?','I’ll bring mine on Monday.','Good. I’ll change Mum’s.','Bring the old card on Monday.','Can you order me another?','I’ll pick it up.','Your new card is here.'],
 ['Alterations','Your mum called about a pair of trousers. Are they ready?','What colour? I’ll ask Ning.','Navy blue. Thank you.','I found the trousers. I’ll take them over.','Wait. I’ll call you tonight.','Give her my best.','Mum thinks she already picked them up. Call her back.'],
 ['School gate','Mum was at the school gate asking about dismissal.','I’ll leave her a voice message.','A long one this time.','She played it again after dinner.','Send me a picture of the shop by the gate.','Same man still sells the ice creams.','She recognised that shop straight away.'],
 ['Shift swap','Can you cover the first hour tomorrow?','Sure. Cover lunch for me?','Deal.','Come over for lunch if you can.','Try Xu. He wanted the early shift.','I’ll ask him.','Did you manage to swap?'],
 ['Market','Will you be home for fish on Monday?','I’ll buy it on the way.','A small one, please.','Mum underlined “small” on her list.','How about dumplings?','You roll the dough.','Mum wants the rolling pin.'],
 ['Bedroom window','The latch is loose. The repairman has one slot left.','Book it. I’ll pay you back.','Let’s see what it costs.','He checked all the windows.','Xu can do it after work.','I’ll send the measurements.','Xu fixed it. Thank him for me.'],
 ['Shop photo','I found another photo of the shop. Want it?','Send both sides, please.','See if you can read the writing.','Dad wrote the opening date on the back.','I’ll collect it tomorrow.','Stay for tea.','Aunt Luo has the whole album ready.'],
 ['Supper','Mum set a place for me, too. Where are you?','Almost done. Go enjoy your evening.','Thanks. Soup’s on the stove.','Ning made it to dinner.','Drop by after dinner?','I’ll bring oranges.','Ning rings the bell, oranges in hand.']
]
export function incident(d,en){
 const row=calls[d]
 return en?[callers[d],...english[d],row[9]]:row
}
// Optional family check-ins. A new still is delivered only to the sister.
export const errands=[
 ['对了，你拍走廊的时候给我发一张。我想给妈买个换鞋凳，怕挡着门。','够了，那张窄凳子摆得下。','Show me the hall.','The narrow stool should fit.'],
 ['帮我拍下缝纫间，妈说想添个放线的小柜子。','就放机子旁边吧，我明天去量量。','Show me the sewing room.','I’ll measure it tomorrow.'],
 ['对了，帮我拍张书房的照片吧。我想看看书桌旁边还能不能放个架子。','那算了，搁个架子，妈拉椅子都费劲。','Show me the study.','No room for shelves after all.'],
 ['厨房开了灯拍一张。我想看看妈切菜那块儿亮不亮。','看到了，柜子底下还得补个灯。','Show me the kitchen with the light on.','The counter needs a light.'],
 ['帮我拍下厨房那张小桌，看看周一吃饭坐不坐得下。','就这儿吧，坐得下。','Show me the kitchen table.','Enough seats for us.'],
 ['卧室有空拍一张，师傅得知道窗户在哪边。','行，给师傅说清楚了。','Show me the bedroom.','I know which window it is now.'],
 ['缝纫间开灯拍一张。妈说想把灯挪一下。','对，难怪她老说暗。我明天找人把灯挪到左边。','Show me the sewing room with the light on.','I see why she wants to move the lamp.'],
 ['拍张客厅给我，看看妈那边亮不亮。','看见了。你晚上到家给我发个消息啊。','Show me the living room.','Let me know when you get home.']
]
