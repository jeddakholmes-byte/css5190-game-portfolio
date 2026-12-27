// Each call has two possible responses. A chapter never assumes a random object appeared.
export const chapters=[
["谁来按开关","The switch","四十二岁了，妈还管我叫小远。早上到维修站，班表刚排到一半，姐说相机装好了。妈确诊阿尔茨海默病后，坚持住在自己家。滑轨相机是她挑的，连的是我的手机。","I’m Yuan, 42. I schedule repairs. After Mum’s Alzheimer’s diagnosis, my sister Ning asked her to move in. Mum chose a camera on a ceiling rail instead. The first message arrives as I open the shop.","七张都拍完了。妈把镜头一关，发来一句话。","Mum switches off the camera and sends one last message."],
["红绳","Red string","我在给师傅们排班，手机在单子底下震了两下。一条是相机发的，说家里有东西动过。另一条是妈发的。","My phone rattles under a stack of work orders. The first camera alert. Mum got there a minute earlier.","我在电话里听见一串钥匙碰在一起的声音。妈说，铺子那把打不开门了，红绳还好好的。","I hear keys jingle down the line. “The shop key doesn’t fit anymore,” Mum says. “The string’s still good.”"],
["四点半","Half past four","这边的电话在响，妈那头的闹钟也在响。小时候一到这个点，隔壁卖豆腐的婶婶就替她看铺子。她赶去学校接我。","The phone rings here just as Mum’s alarm goes off. At this hour our neighbour used to mind the shop while Mum came to get me from school.","我问姐，妈那只闹钟还准吗？姐说，快七分钟。妈自己拨的，怕赶不上。","“Does that clock still keep time?” I ask Ning. “Seven minutes fast. Mum set it that way so she’d never be late.”"],
["右袖口","The right cuff","午休，我低头看了眼自己的袖口。早上掉了颗扣子，一直揣在裤兜里。妈发来一条语音，开头喊的是爸的名字。爸走了六年了。","At lunch I check my cuff. The loose button is still in my pocket. Mum’s voice message starts with Dad’s name. He died six years ago.","我问妈，扣子怎么钉才结实。她教了两遍，忽然问我，“你手上有针吗？”我说没有。她笑出了声。","I ask Mum how to sew a button on properly. Halfway through her second explanation she asks, “Have you even got a needle?” I haven’t. She laughs."],
["蓝边碗","The blue bowl","妈来电话问晚饭摆几个碗。我顺嘴说，爸都走了多少年了。那头只剩碗底擦过桌面的声音。过了一会儿，电话断了。","Mum asks how many bowls to put out. “Dad’s been gone for years,” I say. A bowl scrapes across the table. Then the line goes dead.","我给姐发了条消息，说周一晚上我来。姐回了个笑脸，又补了一句，“那我可跟人约饭了啊。”","I tell Ning I’ll be there Monday evening. Her reply comes straight back. “Good. I’m making dinner plans.”"],
["两张纸","Two notes","姐发了段语音，打哈欠占了半截。昨晚她睡在妈那儿，听见拖鞋从卧室一路响到厨房。来回三趟。","Ning yawns through half her message. She stayed over last night. Three times she heard Mum’s slippers shuffle down to the kitchen and back.","我把下周二和周四的晚班换掉，拍了张班表发给姐。她回了张泳池的课表，拿红笔圈了两个晚上。","I trade away two evening shifts and send Ning my rota. She sends back the pool timetable with Tuesday and Thursday circled."],
["照片右下角","In the corner","妈把相机关了一下午。我打了两次电话，她都说忙。六点多，手机上跳出一张照片。是以前在裁缝铺里照的那张。","Mum turned off the camera all afternoon. Twice I called. Twice she said she was busy. Just after six she sends the old group photo from inside the shop.","那天是我按的快门。妈从抽屉里找了张我的一寸照，剪了半天，贴在合影右下角。“往边上挤挤，坐得下。”","I took that photo. Mum trimmed an old ID portrait of me and pasted it into the corner. “Move over a bit. There’s room.”"],
["五点交班","Five to five","还有五分钟交班。周经理抱着一摞单子往我这边走。我摸了摸裤兜，那颗扣子还在。","Five minutes to handover. Zhou is heading my way with a stack of work orders. I feel for the button in my pocket. Still there.","我把手机揣回兜里，跟那颗扣子搁在一块儿。下车到家还有一段路，我走过了从前放学的那道校门。","I put the phone in my pocket with the button. From the bus stop I walk past my old school gate."]
]
export const days=chapters.map(([title,en,,,end,after])=>[title,en,end,after])
export const chapterText=chapters.map(r=>r.slice(2,4))
export const sceneText=[
["小远，我按灰的这头，你那边还能看见吗？","黑了，妈。再按一下绿的试试？","亮了。你拍吧，我跟你姐吃早点去。","看不见。等你们出门我再拍？","我这就走。拍完叫我一声，我来关。","Yuan, can you still see in if I press the grey end?","It’s gone dark. Try the green one?","There. Take your pictures. Ning and I are off to breakfast.","No. Shall I wait till you go out?","I’m going now. Tell me when you’re done. I’ll switch it off."],
["你看见我那串钥匙没有？系红绳的。","妈，你摸摸外套兜。","有一把。哎，这把是家里的。红绳那把才是铺子的。","你急着去开铺子呀？","有人等着取裤子呢。哎，铺子那把钥匙早就打不开了。","Have you seen my key? The one on the red string.","Try your coat pocket.","Found one. Oh, the red one was for the shop.","Are you going to open the shop?","Someone’s coming for their trousers. Oh, that key hasn’t worked in years."],
["放学了吧？老地方，榕树底下。","妈，我都四十二了，还接啊？","四十二怎么了？下雨还不是得打伞。","妈，我在屋里等，淋不着。","那就好。四点半一响，我就怕你又往雨里跑。","School out? Wait by the big tree.","Mum, I’m forty-two. Still picking me up?","Forty-two or not, you still need an umbrella.","I’m indoors and dry, Mum.","Good. I always think of you when that alarm rings."],
["老陈，你那袖口我补好了。","妈，是我。爸那件蓝灰的工服？","小远啊。是啊，你爸老拿那只胳膊抱你。","又是右边吧？","对。你小时候趴在你爸胳膊上，净揪那块补丁。","Chen, I’ve mended your sleeve.","It’s Yuan. Dad’s blue work jacket?","Oh, Yuan. Yes. He used that arm to carry you.","The right sleeve again?","Yes. You always picked at that patch when Dad held you."],
["小远，听得见吗？","妈，刚才我话说重了。","我听见了。蓝边碗我还给你爸摆着。你那只呢？","妈，周一晚上我回来吃。","那我给你也摆一只。你爸的蓝边碗还放老地方。","Yuan, can you hear me?","Sorry, Mum. That came out wrong.","I heard you. I’ll put out your dad’s blue bowl. What about yours?","I’ll be home for dinner Monday.","I’ll write it down. Leave Dad’s blue bowl out, will you?"],
["我是不是又问过你，灶关了没有？","问过。妈，你昨晚睡着没？","睡一阵醒一阵。我想写两张纸，灶边贴一张，门上再贴一张。","妈，刚才说要我带什么来着？","带支粗点的笔。我写两张关火的条子，贴灶边和门口。","Did I already ask about the stove?","Yes. Did you get any sleep?","On and off. I’ll write two notes, one by the stove and one by the door.","What did you want me to bring?","A thick pen. I’ll write two reminders about the stove. One by it, one on the door."],
["你看看，少了谁？","没我呀。那天我照的。","你再放大点儿，右下角。","爸怎么还端着个茶缸？","喊了半天也不肯放下。你再找找你自己。","Look closely. Who’s missing?","Me. I took the picture.","Zoom in. Bottom right.","Dad’s still got his mug in his hand.","He wouldn’t put it down. Now find yourself."],
["小远，今天星期几？","星期一。说好今天我洗碗。","那我可不洗了。你姐也是这么说的。","妈，你还留着黑线吗？","有。你把衣裳穿来，我看看。","What day is it, Yuan?","Monday. My turn to do the dishes.","Good. Your sister said the same thing.","Still got any black thread, Mum?","Yes. Wear the shirt over. I’ll take a look."]
]
export const familyLine=sceneText.map(r=>r[0]),familyEN=sceneText.map(r=>r[5]),sonLine=sceneText.map(r=>r[1])
export const ning=[
['我陪妈买早点去了。相机是她自己挑的，绿键接通，灰键就停。','她知道谁能看吗？','知道。昨晚还问过我，你们经理可看不见吧。','我在站里，有事我先看。','行，我在附近。得进屋的事你叫我。'],
['妈找过钥匙了。备用的在我这儿。','妈刚才也问我了。家里那把在她兜里。','找着了就好。她老惦记着回铺子开门。','姐，备用钥匙在你那儿吧？','在，我昨天试过了，能开。'],
['她又说要去接你了吧？我陪她坐会儿。','她还记得校门口那棵树。','那会儿我也在。你出来先找妈，从来不找我。','姐，四点半的闹钟还响着？','嗯。她说这个钟走得最准，别给她换。'],
['妈早上问我爸上哪班。我一下没接上话。','刚才妈把我叫成爸，我也愣了一下。','她后来自己说，哦，今天不用去厂里了。','那件工服你留着吧。','留着呢。右边袖口，妈用你旧校服的布补过。'],
['刚才妈问你还回不回来。','刚才我跟妈说急了，提起爸了。','我知道。我头回也跟她掰扯了半天。','周一晚上我去，换你歇歇。','这回说好啊。我想跟朋友出去吃顿饭。'],
['我想周二晚上去游个泳。你那天能早点走吗？','你周二去游泳吧，周二周四我来。','那我今天就去把课续了。','把你下周的班表给我看看？','我发了。空白的晚上你挑两天，我就能去。'],
['妈说让我找胶水，翻了半天。她给你发照片了吧？','下次打电话我先问她想不想开。','嗯。她要是不想开，我就上去坐一会儿。','姐，你那裤子改好了没？','刚试了。还别说，她一眼就看出我两条腿不一样长。'],
['菜我买了，放冰箱上层。我今晚出去吃，你来接班。','姐，这一周辛苦了。','那你洗碗。明早我来检查。','我下班直接过去。','行。要是路上堵，先给妈打个电话。']
]
export const memories=[
['铺子里的老照片','The shop photo','街坊的照片|最近拍的照片|角上粘着我的小照片','Neighbours|Recent print|My tiny portrait in the corner','那天我拿着相机。妈后来是怎么把我也放进照片里的？','I was behind the camera. How did Mum put me in the picture?'],
['钥匙','The key','新配的钥匙|常用的门钥匙|系着红绳的旧钥匙','A spare|House key|Old key on a red string','妈找的那把打不开新锁的钥匙，拴着什么？','How did Mum mark the old shop key?'],
['爸的工服','Dad’s jacket','刚做好的新衣|没有补过的袖口|右袖上那块补丁','New coat|Unmended sleeve|Patch on the right sleeve','爸老用一只胳膊抱我。哪儿磨得最快？','Dad carried me on one arm. Where did his jacket wear thin?'],
['四点半','Half past four','早班闹铃|午睡的闹铃|提醒接我放学的钟','Early shift|Nap timer|School pickup alarm','妈说闹钟一响就惦记我。那时她要去哪儿？','What was the alarm for?'],
['出门前','Before going out','购物单|一张取衣单|两张手写的关火提醒','Shopping list|Receipt|Handwritten stove reminders','妈想了个什么办法，省得自己来回跑？','What did Mum write to save herself the walk?'],
['留个位置','A place at the table','自己吃|只摆两副碗筷|还给爸留着一副','Dinner alone|Two settings|A place for Dad too','妈摆碗筷时，还惦记着谁的位置？','Whose place did Mum want to keep?']
]
export {prompts,siblingAnswers} from './calls.ts'
export {work,brief,review,confirmed,reassign,hurry,transfer,insist,assignment} from './shift.ts'
