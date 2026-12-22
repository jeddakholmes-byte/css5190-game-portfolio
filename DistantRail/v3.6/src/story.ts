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
 ['放学铃','After school','四点半，妈发来消息，说要去校门口接我。那只老闹钟还定在我放学的点。','At half past four Mum calls to ask if I need picking up from school. Her old alarm is still set for the last bell.'],
 ['袖口','The frayed cuff','爸在的时候总用左手抱我。那件工服的左袖口，妈用三种颜色的线补过三回。','Dad always carried me on his left. Mum mended that cuff three times, each time with different thread.'],
 ['四个人','Four places','姐搬出去那年，爸走了。后来每到周末，妈还是习惯给我们四个人摆碗筷。','Dad died the year my sister moved out. On weekends Mum still set the table for the four of us.'],
 ['大字笔','The thick marker','我买了提醒器。妈却说，给她带两支粗笔就行。冰箱上那几张字条，她自己写得最顺手。','I bought a reminder clock. Mum asked for two thick markers instead. She likes to write her own notes.'],
 ['照片的角落','The corner of a photo','那次合影是我拍的。洗出来以后，妈剪下我的证件照，贴在了右下角。','I took that family photo. Mum cut out my school portrait and taped me into the corner.'],
 ['下班以后','After work','下班了。我把相册放进包里，给姐发了条消息。“今晚我回去，陪妈慢慢翻。”','My sister offers to take over tonight. I still want to get home early and finish that song with Mum.']
]
// One print order, from the brief to the community centre handover.
export const work=`小远，社区要做一本《老街相册》。下午三点开选片会，你约一下设计组吧。|The community centre wants an album of the old streets. Can you arrange a 3 pm photo review?|我来发邀请。|I’ll send the invite.|我在调家里的镜头，稍后发。|I’m setting up Mum’s camera. Give me a moment.|负责老照片的小林在外地，怎么让他一起选片？|Lin has the archive and is out of town. How can he join?|把视频会议链接也发给他。|Send him a video link.|只给他发会议室号。|Just send the room number.
昨天选的照片定了。社区把相册从 60 本加到了 80 本，报价得改。|The photos are set. They want 80 albums instead of 60. Please revise the quote.|我先撤回旧报价。|I’ll withdraw the old quote.|等我跟我姐说句话，马上改。|I’ll call my sister, then update it.|印厂还是每本 25 元。80 本，不含运费，一共多少？|The printer charges 25 per copy. Total for 80 before shipping?|两千元，另算运费。|2,000 plus shipping.|一千五百元，另算运费。|1,500 plus shipping.
社区同意了两千元的报价。样稿做好了，先给他们看一页跨页。|They approved the 2,000 quote. Send one sample spread.|好，我从排版文件里单独导出。|I’ll export a spread.|稍等，我刚接到我妈的电话。|One moment. Mum just called.|设计师在页边写了成本和改稿意见，给社区哪一版？|The designer added costs and comments in the margin. Which copy goes out?|隐藏批注，发看样版。|Send a clean proof.|连成本批注一起发。|Include the internal notes.
昨天看样的老人认出了照片里那家裁缝铺。社区约了今天四点，当面核对店名。|A reader recognised the tailor’s shop. They’ll confirm the name at 4 pm.|我带着样稿过去。|I’ll bring the proof.|我先问问我妈，她以前就在那条街做衣服。|I’ll ask Mum first. She sewed on that street.|从公司过去半小时，咱们提前十分钟到。几点走？|It takes half an hour. We need to be ten minutes early. When do we leave?|三点二十出发。|3:20.|三点四十出发。|3:40.
店名改成了「春华裁缝铺」。印厂今晚要开机了，麻烦核对一下文件。|The shop was called Spring Blossom. Check the files before tonight’s print run.|我对一下昨天的记录。|I’ll check our notes.|我把店名写给我妈看，稍等一下。|I’ll show Mum the name first.|周四的样稿还写着旧店名，今天的终稿已经改好了。发哪份？|Thursday’s proof still has the wrong name. Today’s final is corrected. Which file?|周五终稿。|Friday’s final.|周四样稿。|Thursday’s proof.
印厂把 80 本分成 8 箱送来了。有一箱进了水，周一要交货。|The 80 albums arrived in eight cartons. One is wet. Delivery is on Monday.|我来拍照，联系印厂补印。|I’ll document it and order replacements.|我在陪家里人，稍后核对。|I’m with family. I’ll check shortly.|每箱十本，湿的那箱整箱换。现在能交付几本？|Ten per carton. Replace the wet one. How many are ready now?|七十本，另十本等补印。|70 ready and 10 to replace.|八十本都可以交。|All 80 are ready.
补印的十本齐了。明天社区办分享会，想请你讲讲那张裁缝铺的照片。|The ten replacements arrived. Can you tell the tailor’s story at tomorrow’s launch?|我去问问当年在店里做工的人。|I’ll talk to someone who worked there.|等我陪妈看完老照片就写。|I’ll write after we look through the photos.|总共十二分钟，留三分钟给街坊提问。你能讲多久？|You have 12 minutes with three for questions. How long can you speak?|九分钟。|Nine minutes.|十二分钟。|Twelve minutes.
刚才听你讲才知道，照片里靠窗那台缝纫机是你妈妈的。她想要一本吗？|I didn’t know that sewing machine by the window was your mum’s. Would she like a copy?|想。我答应今晚拿回去。|Yes. I promised her a copy tonight.|我得早点回去陪她，能帮我留一本吗？|Can you set one aside? I’m going home early.|社区的 80 本已经签收了，桌上还有一本作者样书。带哪本回家？|The centre signed for all 80. There’s an author copy on my desk. Which one will you take?|拿桌上的样书。|The author copy.|从交付的箱里抽一本。|One from the delivery.`.split('\n').map(row=>row.split('|'))
export const handoff=[
 ['小林收到链接了。他带来了整整一箱老照片。','小林在外地，我把视频链接补给他了。'],
 ['好，两千元的报价我发给社区了。','那是六十本的价格。我改成两千元再发。'],
 ['样稿收到了。明天一起去听听街坊的意见。','成本不能发出去。我另导了一份看样版。'],
 ['好，三点二十在楼下见。','那就迟到了。我约了三点二十的车。'],
 ['好，印厂收到周五的终稿了。','周四那份店名有误，我已换成周五终稿。'],
 ['印厂答应今晚补齐剩下的十本。','湿的十本得换。我已经联系印厂补印了。'],
 ['好的，我把九分钟的讲稿排进流程。','得留出答疑时间。我把开场那段接过来，你讲九分钟。'],
 ['样书装在牛皮纸袋里了。今天辛苦了，早点回去吧。','交付的别动。样书给你装好了，回家吧。']
]
export const familyLine=[
 '小远，今天我在你姐这儿。家里的镜头接好了吧？每个屋拍一张，回头让我也看看。',
 '昨晚看了你拍的照片。门口挂钥匙的钩子还在，你那把系红绳的还在吗？',
 '小远，四点半放学吧？下雨就站在榕树底下，妈去接你。',
 '你问老街那家店？叫春华。窗边的位置光好，给你爸补袖口，我就坐那儿。',
 '看见你发的店名了。我给店里的师傅带过汤，你爸每次都说我盐放重了。',
 '别给我买那个会响的提醒器了。买支粗笔吧，厨房的字条我自己写。',
 '你姐来找老照片，把那张全家福也翻出来了。右下角那个小脑袋是你。',
 '今天能看到那本相册了吧？那张缝纫机的照片，你回来翻给我看。'
]
export const familyEN=[
 'I’m at your sister’s. Take one picture in every room and show me later.',
 'I saw your pictures. Do you still have the key with the red cord?',
 'School ends at half past four, right? Wait under the banyan if it rains.',
 'That shop was Spring Blossom. I used to mend Dad’s jacket by the window.',
 'I saw the shop name. Dad used to say my soup was too salty.',
 'A thick marker will do. I’d like to write my own notes.',
 'Your sister found the family portrait. That little face in the corner is you.',
 'Will you show me the sewing machine picture in the album tonight?'
]
export const prompts=`妈，伞放在这儿，是怕我淋雨吗？
妈，箱子都收好了，你想去哪儿？我陪你。
妈，地上的药先别动，我让姐来陪你。
妈，画框有点歪，你刚才在找什么？
妈，门口这些纸条是留给谁的呀？
妈，你在翻以前的衣服吗？
妈，沙发旁边的椅子是给谁留的？
妈，门口怎么又挂了一把钥匙？
妈，我看见鞋在冰箱里了，咱们等姐回来一起收吧。
妈，怎么今天摆了四副碗筷呀？
妈，先离开厨房，我马上找人来帮忙。
妈，微波炉冒火花了，你先离开厨房，我来找人。
妈，桌上那块是香皂，先别吃，等我回来。
妈，你换了个位子看风景呀？
妈，桌上那瓶是洗涤剂，先放着，我回来收。
妈，椅子叠起来不稳，你要什么我回来拿。
妈，字条上的字够大吗？
妈，日历散了一地。今天几号，我念给你听吧。
妈，摆了这么多杯子，家里要来客人吗？
妈，走廊那两只箱子，你是给谁收的？
妈，伞怎么拿到走廊来了？
妈，这把椅子放这儿坐着舒服吗？
妈，日历上的照片，你还记得哪年拍的吗？
妈，门口凳子上怎么放了个枕头？
妈，床上这么多闹钟，你怕错过什么呀？
妈，镜子盖起来是不是睡得踏实一点？
妈，爸的工服还留着呢？给我讲讲袖口那儿吧。
妈，别踩那两把椅子。你要找什么，我回来拿。
妈，这些衣服要我帮你一起找吗？
妈，枕头怎么跑床尾去了？
妈，床尾那只箱子，是想去哪里玩呀？
妈，床边这些纸条是提醒你什么的？
妈，滚筒里好像有鞋。先离远点，等姐来看看。
妈，浴缸边上都是水，你先别进去，姐马上就到。
妈，马桶里纸有点多，咱们先不用它。
妈，洗衣机上也放了一个闹钟呀？
妈，浴缸上怎么有盘点心？
妈，你把毛巾挂在淋浴杆上啦？
妈，门口白色的脚印是怎么回事？小心脚下。
妈，浴垫铺门口，走起来踏实些吗？
妈，是我小时候那把钥匙吗？
妈，书桌旁的箱子里装的什么呀？
妈，我送的闹钟你还在用啊？
妈，书桌上怎么摆了两只碗？
妈，桌上那封信怎么撕了？
妈，桌上这张合照里的我，当时几岁呀？
妈，爸的衣服口袋里还有东西吗？
妈，墙边的绿植是谁送你的呀？
妈，工服怎么总是磨破左边的袖口呀？
妈，缝纫机边摆个闹钟，是提醒自己歇一歇吗？
妈，又在给我修钥匙上的绳子吗？
妈，别踩那两把椅子，要拿什么等我回去。
妈，今天怎么把缝纫机盖起来啦？
妈，那碟饼干是留给我的吗？
妈，地上这些碎布还留着呀？
妈，板子有点歪，刚才在找什么呀？`.split('\n')
export const sonLine=[
 '接好了。等我拍齐了，给您发一份。','在呢。那根红绳我一直没舍得换。','我这边没下雨，您在家等我就好。','原来那家店叫春华！我正帮社区整理老照片，下午就把名字告诉他们。','我记得，后来您都让他自己加盐。','好，我买两支。一支放厨房，一支放书桌。','难怪我记得那天是我拍的照。妈，我明天就能把新相册带回家了。','好，我下班就往家走。'
]
