// Each call has two possible responses. A chapter never assumes a random object appeared.
export const chapters=[
["谁来按开关","The switch","我叫陈远，四十二岁，在家电维修站排班。妈确诊阿尔茨海默病以后，还是想住自己家。今天姐给她装了台滑轨相机。妈能随时关掉，我在手机上就能看见家里。","I’m Yuan, 42. I schedule repairs. After Mum’s Alzheimer’s diagnosis, my sister Ning asked her to move in. Mum chose a camera on a ceiling rail instead. The first message arrives as I open the shop.","七张都拍完了。妈把镜头一关，发来一句话。","Mum switches off the camera and sends one last message."],
["红绳","Red string","我在给师傅们排班，手机在单子底下震了两下。一条是相机发的，说家里有东西动过。另一条是妈发的。","My phone rattles under a stack of work orders. The first camera alert. Mum got there a minute earlier.","我在电话里听见一串钥匙碰在一起的声音。妈说，铺子那把打不开门了，红绳还好好的。","I hear keys jingle down the line. “The shop key doesn’t fit anymore,” Mum says. “The string’s still good.”"],
["四点半","Half past four","这边的电话在响，妈那头的闹钟也在响。小时候一到这个点，隔壁卖豆腐的婶婶就替她看铺子。她赶去学校接我。","The phone rings here just as Mum’s alarm goes off. At this hour our neighbour used to mind the shop while Mum came to get me from school.","我问姐，妈那只闹钟还准吗？姐说，快七分钟。妈自己拨的，怕赶不上。","“Does that clock still keep time?” I ask Ning. “Seven minutes fast. Mum set it that way so she’d never be late.”"],
["右袖口","The right cuff","午休，我低头看了眼自己的袖口。早上掉了颗扣子，一直揣在裤兜里。妈发来一条语音，开头喊的是爸的名字。爸走了六年了。","At lunch I check my cuff. The loose button is still in my pocket. Mum’s voice message starts with Dad’s name. He died six years ago.","我问妈，扣子怎么钉才结实。她教了两遍，忽然问我，“你手上有针吗？”我说没有。她笑出了声。","I ask Mum how to sew a button on properly. Halfway through her second explanation she asks, “Have you even got a needle?” I haven’t. She laughs."],
["蓝边碗","The blue bowl","妈来电话问晚饭摆几个碗。我顺嘴说，爸都走了多少年了。那头只剩碗底擦过桌面的声音。过了一会儿，电话断了。","Mum asks how many bowls to put out. “Dad’s been gone for years,” I say. A bowl scrapes across the table. Then the line goes dead.","我在班表上圈了个星期一，写上“回家吃饭”。写完才发现，这一格里已经有一行一样的字了。","I tell Ning I’ll be there Monday evening. Her reply comes straight back. “Good. I’m making dinner plans.”"],
["两张纸","Two notes","姐发了段语音，打哈欠占了半截。昨晚她睡在妈那儿，听见拖鞋从卧室一路响到厨房。来回三趟。","Ning yawns through half her message. She stayed over last night. Three times she heard Mum’s slippers shuffle down to the kitchen and back.","我把下周二和周四的晚班换掉，拍了张班表发给姐。她回了张泳池的课表，拿红笔圈了两个晚上。","I trade away two evening shifts and send Ning my rota. She sends back the pool timetable with Tuesday and Thursday circled."],
["照片右下角","In the corner","妈把相机关了一下午。我打了两次电话，她都说忙。六点多，手机上跳出一张照片。是以前在裁缝铺里照的那张。","Mum turned off the camera all afternoon. Twice I called. Twice she said she was busy. Just after six she sends the old group photo from inside the shop.","那天是我按的快门。妈从抽屉里找了张我的一寸照，剪了半天，贴在合影右下角。“往边上挤挤，坐得下。”","I took that photo. Mum trimmed an old ID portrait of me and pasted it into the corner. “Move over a bit. There’s room.”"],
["五点交班","Five to five","还有五分钟交班。周经理抱着一摞单子往我这边走。我摸了摸裤兜，那颗扣子还在。","Five minutes to handover. Zhou is heading my way with a stack of work orders. I feel for the button in my pocket. Still there.","我把手机揣回兜里，跟那颗扣子搁在一块儿。下车到家还有一段路，我走过了从前放学的那道校门。","I put the phone in my pocket with the button. From the bus stop I walk past my old school gate."]
]
export const days=chapters.map(([title,en,,,end,after])=>[title,en,end,after])
export const chapterText=chapters.map(r=>r.slice(2,4))
export const sceneText=[
["小远，我摁了一下灰的。你那边还有画面吗？", "没了。妈，你再按下绿的试试。", "好了吧？那你拍吧，我跟你姐下楼买早点去。", "黑了。等你出门我再拍？", "行，我现在就走。拍完跟我说一声啊。", "Yuan, can you still see in if I press the grey end?", "It’s gone dark. Try the green one?", "There. Take your pictures. Ning and I are off to breakfast.", "No. Shall I wait till you go out?", "I’m going now. Tell me when you’re done. I’ll switch it off."],
["小远，你见我那串钥匙没？就拴根红绳那串。", "昨天那件外套呢？你摸摸兜。", "有一把。哎，这把是开家里门的。", "你找铺子那把呀？", "是啊。人家说好今天来取裤子的，别让人白跑一趟。", "Have you seen my key? The one on the red string.", "Try your coat pocket.", "Found one. Oh, the red one was for the shop.", "Are you going to open the shop?", "Someone’s coming for their trousers. Oh, that key hasn’t worked in years."],
["小远，出来别乱跑啊，在榕树底下等我。", "妈，我早毕业啦。今天还在站里上班呢。", "哦，对。刚才那钟一响，我就想着该去接你了。", "我在屋里呢，淋不着。你也别出来了。", "那就好。你小时候一下雨就往外冲，拦都拦不住。", "School out? Wait by the big tree.", "Mum, I’m forty-two. Still picking me up?", "Forty-two or not, you still need an umbrella.", "I’m indoors and dry, Mum.", "Good. I always think of you when that alarm rings."],
["老陈，袖口给你补好了。明早走的时候记着拿。", "妈，是我，小远。你说的是爸那件蓝工服吧？", "是小远啊。对，你爸那件，右边都磨透了。", "这回又是右手那边？", "可不是嘛。他老拿那只胳膊抱你，你还非得揪着那块布。", "Chen, I’ve mended your sleeve.", "It’s Yuan. Dad’s blue work jacket?", "Oh, Yuan. Yes. He used that arm to carry you.", "The right sleeve again?", "Yes. You always picked at that patch when Dad held you."],
["小远，刚才是你挂的，还是我碰哪儿了？", "妈，我刚才说话急了。你接着说。", "我是想问，你回来吃饭不？我好知道蒸多少米。", "妈，周一我回来吃，给我留个座。", "那你坐我边上。你爸那只蓝边碗还搁老地方。", "Yuan, can you hear me?", "Sorry, Mum. That came out wrong.", "I heard you. I’ll put out your dad’s blue bowl. What about yours?", "I’ll be home for dinner Monday.", "I’ll write it down. Leave Dad’s blue bowl out, will you?"],
["我刚是不是问过你了？灶上那火关了吧？", "问过了。妈，昨天晚上又没睡好啊？", "一躺下就惦记。我想写两张纸，灶边贴一张，门口再贴一张。", "你上回说让我带支笔来，是要写什么呀？", "写个“关火”。灶边一张，门口一张。得粗点儿的笔。", "Did I already ask about the stove?", "Yes. Did you get any sleep?", "On and off. I’ll write two notes, one by the stove and one by the door.", "What did you want me to bring?", "A thick pen. I’ll write two reminders about the stove. One by it, one on the door."],
["我发那张照片你点开看了没？数数少了谁？", "少了我呗，那天我给你们照的。", "你把右下角放大了再看看。", "我爸怎么还端着茶缸呢？", "说他半天也不肯放。你再找找你自己。", "Look closely. Who’s missing?", "Me. I took the picture.", "Zoom in. Bottom right.", "Dad’s still got his mug in his hand.", "He wouldn’t put it down. Now find yourself."],
["小远，今儿星期几了？", "星期一。说好了今天碗归我洗。", "那我就不动了。你姐也是这么说的。", "星期一，今天我回去。妈，家里还有黑线吗？", "有啊。哪儿开线了？你穿过来我看看。", "What day is it, Yuan?", "Monday. My turn to do the dishes.", "Good. Your sister said the same thing.", "Still got any black thread, Mum?", "Yes. Wear the shirt over. I’ll take a look."]
]
export const familyLine=sceneText.map(r=>r[0]),familyEN=sceneText.map(r=>r[5]),sonLine=sceneText.map(r=>r[1])
export const ning=[
["我跟妈下楼买早点了。你先拍吧，她说别拍到她。", "她自己会关吗？", "会。刚才按一下就问我，怎么光看得见家里，看不见你上班。", "行，我拍完给她发消息。", "你也赶紧吃点东西，妈都问我两遍了。"],
["妈刚打电话找钥匙，还跟我说有人等着她开门。", "她也问我了。家里还有备用的吧？", "有，在我包里。她找的多半是铺子那把。", "罗姨最近是不是找过她？", "前两天在楼下碰见了，俩人聊了半天改裤脚的事。"],
["妈给你发消息没？我一听那个闹钟响就知道她又该找你了。", "说让我在榕树底下等。", "你记不记得，有回你跑去买冰棍，我跟妈找了你两条街。", "她那个闹钟还没换啊？", "舍不得。上回我给她买了个新的，她又给我装回袋子里了。"],
["早上妈让我把爸的饭盒找出来。我愣了半天，也不知道怎么接。", "她刚还管我叫老陈呢。", "你跟爸接电话那声“喂”还真挺像的。", "那个铝饭盒你还留着吗？", "留着呢，妈拿它装线轴了。"],
["刚跟妈说什么了？我打过去，她问我你是不是生气了。", "没生气。我嘴快，说爸早走了。", "我也说过。你等会儿跟她说说周一吃啥，她惦记着呢。", "我周一过去吃晚饭，你歇一晚上。", "真的啊？那我可约人了，你别临时变卦。"],
["游泳馆问我还续不续课。下周二晚上你能过来陪妈吗？", "能。周四晚上也行，你把课约上吧。", "你可记着啊，上回泳衣都换好了你才说要加班。", "你那课几点开始？我算下从站里过来要多久。", "七点半。你七点前能到就行。"],
["妈折腾一下午了，非让我给她找胶水。照片发你没？", "发了。她从哪儿翻出我那张证件照的？", "装纽扣的铁盒里。底下还有我小学的学生证呢。", "我怎么记得那天你没去？", "我站妈后面呢。你光顾着摆弄相机了吧。"],
["菜放冰箱上层了。你快下班了吧？", "嗯，今天我洗碗。", "你可算记得了。上次你说泡一泡，我第二天去还泡着呢。", "交完单我就走。路上再带点什么？", "不用，够吃了。到家给我发个消息就行。"]
]
export const memories=[
['铺子里的老照片','The shop photo','街坊的照片|最近拍的照片|角上粘着我的小照片','Neighbours|Recent print|My tiny portrait in the corner','那天我拿着相机。妈后来是怎么把我也放进照片里的？','I was behind the camera. How did Mum put me in the picture?'],
['钥匙','The key','新配的钥匙|常用的门钥匙|系着红绳的旧钥匙','A spare|House key|Old key on a red string','妈找的那把打不开新锁的钥匙，拴着什么？','How did Mum mark the old shop key?'],
['爸的工服','Dad’s jacket','刚做好的新衣|没有补过的袖口|右袖上那块补丁','New coat|Unmended sleeve|Patch on the right sleeve','爸老用一只胳膊抱我。哪儿磨得最快？','Dad carried me on one arm. Where did his jacket wear thin?'],
['四点半','Half past four','早班闹铃|午睡的闹铃|提醒接我放学的钟','Early shift|Nap timer|School pickup alarm','妈说闹钟一响就惦记我。那时她要去哪儿？','What was the alarm for?'],
['出门前','Before going out','购物单|一张取衣单|两张手写的关火提醒','Shopping list|Receipt|Handwritten stove reminders','妈想了个什么办法，省得自己来回跑？','What did Mum write to save herself the walk?'],
['留个位置','A place at the table','自己吃|只摆两副碗筷|还给爸留着一副','Dinner alone|Two settings|A place for Dad too','妈总把蓝边碗留给谁？','Whose place did Mum want to keep?']
]
export {prompts,siblingAnswers} from './calls.ts'
export {work,brief,review,confirmed,reassign,hurry,transfer,insist,assignment} from './shift.ts'
