export const memories=[
['全家福','Family portrait','裁掉空位|只留近照|把儿子的照片贴在了角落','Crop the gap|Keep a recent print|My photo taped in the corner'],
['旧钥匙','Old key','新配的钥匙|擦亮的钥匙|打不开新门的红绳钥匙','New spare|Polished key|Red cord, wrong lock'],
['旧工服','Work jacket','合身的新衣|洗净的外套|袖口打过补丁的旧工服','New jacket|Freshly washed|His old patch'],
['老闹钟','Alarm clock','准时的钟|静音的钟|贴着儿子放学时间的钟','Exact time|Silent alarm|His school time marked'],
['墙上的便签','Reminders','整齐的日程表|一行打印字|重叠的手写「关火」','Neat schedule|Printed label|Repeated handwritten notes'],
['晚餐','Dinner','一个人的碗筷|两个人的位置|四副碗筷，等一家人','One place|Two settings|Four places for everyone']
]

// Short exchanges. The first decision changes the second message and the work outcome.
export const days=[
 ['记住这个家','The way it was','周一，妈去姐姐家吃饭了。新装的摄像头刚接通，我想先把家里各处拍下来。','Monday. Mum is having lunch at my sister’s. The rail camera just came online. I’ll take a picture of each room.'],
 ['钥匙还在','The spare key','妈问我是不是又忘带钥匙。我隔着口袋摸到那个红绳结。小时候，我总把钥匙丢在操场上。','Mum asks if I’ve lost my key again. I feel its red knot through my pocket. I used to lose keys on the playground.'],
 ['放学铃','After school','四点半，妈打来电话，问我要不要去校门口接我。那只老闹钟还定在我放学的点。','At half past four Mum calls to ask if I need picking up from school. Her old alarm is still set for the last bell.'],
 ['袖口','The frayed cuff','爸在的时候总用左手抱我。那件工服的左袖口，妈用三种颜色的线补过三回。','Dad always carried me on his left. Mum mended that cuff three times, each time with different thread.'],
 ['四个人','Four places','姐搬出去那年，爸走了。后来每到周末，妈还是习惯给我们四个人摆碗筷。','Dad died the year my sister moved out. On weekends Mum still set the table for the four of us.'],
 ['大字笔','The thick marker','我买了提醒器。妈却说，给她带两支粗笔就行。冰箱上那几张字条，她自己写得最顺手。','I bought a reminder clock. Mum asked for two thick markers instead. She likes to write her own notes.'],
 ['照片的角落','The corner of a photo','那次合影是我拍的。洗出来以后，妈剪下我的证件照，贴在了右下角。','I took that family photo. Mum cut out my school portrait and taped me into the corner.'],
 ['下班以后','After work','姐说今晚她来换班。我还是想早点回去，陪妈把那首老歌听完。','My sister offers to take over tonight. I still want to get home early and finish that song with Mum.']
]
export const work=`今天开会改到三点了。能帮我通知设计组吗？|We’re meeting at three. Can you tell Design?|我来更新会议邀请。|I’ll update the invite.|我得晚点才能处理。|I need a little time.|小林在外地，记得给他留个线上入口。|Lin is out of town. Make sure he can join.|补上视频链接。|Add a video link.|只发会议室号。|Just send the room number.
报价单先别发。客户刚把数量从 60 改到 80 了。|Hold the quote. The order went from 60 to 80.|我按 80 份重新核算。|I’ll recalculate for 80.|我还在路上，晚点看。|I’m on my way. Give me a bit.|单价 25，运费另算。小计多少？|25 each, shipping extra. Subtotal?|2,000，不含运费。|2,000 before shipping.|1,500，不含运费。|1,500 before shipping.
客户要一页摘要，先别把内部版发出去。|The client wants a one-page summary. Keep the internal copy here.|我单独导一份。|I’ll export a separate copy.|十分钟后发你。|Give me ten minutes.|文件里还有批注吗？|Are there comments in the file?|清掉批注再发。|Remove the comments first.|把修订记录也带上。|Include the edit history.
四点见客户，路上要半小时，最好提前十分钟到。|The client meeting is at four. Allow 30 minutes to get there and arrive ten minutes early.|好，我来叫车。|I’ll book the cab.|我得先回个家里的电话。|I need to call home first.|那几点从公司走？|When should we leave?|15:20 出发。|Leave at 3:20.|15:40 出发。|Leave at 3:40.
样品到了 12 箱，有两箱外包装破了。|Twelve cartons arrived. Two are damaged.|我先拍照登记。|I’ll document the damage.|我手上还有点事。|I’m tied up just now.|只把完好的入库，登记几箱？|Only book the intact cartons. How many?|10 箱。|Ten.|12 箱。|Twelve.
报销单里有两张一样的打车票，帮我看一下。|There are two identical cab receipts in the claim.|我核对一下订单号。|I’ll check the trip IDs.|能稍等我一会儿吗？|Can you give me a minute?|订单号、时间和金额全都一样。|Same ID, time and fare.|只保留一张。|Keep one receipt.|两张都报。|Claim both.
明天的演示限时 12 分钟，要留 3 分钟答疑。|We have 12 minutes tomorrow, including three for questions.|我把稿子压短。|I’ll shorten the talk.|我晚点再排练。|I’ll rehearse later.|给你自己留几分钟讲？|How long for the talk?|9 分钟。|Nine minutes.|12 分钟。|Twelve minutes.
客户确认用周五的终稿。下班前把交接做了吧。|They approved Friday’s final. Hand it over before you leave.|好，我整理交接清单。|I’ll write up the handover.|我今天想早点回家。|I need to get home early.|共享盘里有周四草稿和周五终稿，发哪份？|Thursday’s draft or Friday’s final?|周五终稿。|Friday’s final.|周四草稿。|Thursday’s draft.`.split('\n').map(row=>row.split('|'))
