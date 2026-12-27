// Each call has two possible responses. A chapter never assumes a random object appeared.
export const chapters=[
["两个香菇包", "Two mushroom buns", "我叫陈远，四十二岁，在家电维修站给师傅们排班。妈确诊阿尔茨海默病以后，还是想一个人住。上周她找不着钥匙，我隔着电话陪她找了快一个钟头。", "I’m Chen Yuan, 42. I schedule repair calls. Mum wants to keep living at home despite her Alzheimer’s. Last week we spent an hour on the phone looking for her keys.", "我给妈发消息，说家里都拍好了。刚放下手机，前台就喊我去拿早饭。", "I text Mum that I’ve finished all seven rooms. Her reply comes straight back."],
["红绳", "Red string", "刚给小林排完上午的活，家里的相机就发来提醒，说有几样东西挪了位置。正翻着昨天拍的照片，妈也发来了消息。", "I’ve just sent Lin his morning jobs when the first alert comes in from home. Mum has already messaged me.", "姐在妈的针线盒里找到了那串钥匙。裁缝铺早就换了锁，妈还把钥匙上的红绳拆下来，重新编了一遍。", "Ning found the keys in Mum’s sewing box. They changed the lock at the shop years ago. Mum still rebraided the red string."],
["四点半", "Half past four", "小时候，妈每天下午四点半准时关掉缝纫机，托隔壁的罗姨看会儿店，骑车去学校接我。今天刚到四点半，她就给我发了消息。", "When I was little, Mum stopped sewing at half past four. Aunt Luo watched the shop while Mum cycled to school to get me. Today, right on cue, a message.", "我问姐，妈那只闹钟还准吗？姐说，快七分钟。妈自己拨的，怕赶不上。", "“Does that clock still keep time?” I ask Ning. “Seven minutes fast. Mum set it that way so she’d never be late.”"],
["右袖口", "The right cuff", "午休时，我摸到兜里那颗扣子。早上穿衬衫掉的，想着回家让妈给缝上。正巧她发来一条语音。开口叫的是爸的名字。爸走了六年了。", "At lunch I check my cuff. The loose button is still in my pocket. Mum’s voice message starts with Dad’s name. He died six years ago.", "我问妈，扣子怎么钉才结实。她教了两遍，忽然问我，“你手上有针吗？”我说没有。她笑出了声。", "I ask Mum how to sew a button on properly. Halfway through her second explanation she asks, “Have you even got a needle?” I haven’t. She laughs."],
["蓝边碗", "The blue bowl", "刚才妈打电话来，说晚饭给爸留了条鱼。我脱口就说，爸都走了多少年了。电话那头静了一会儿，挂了。", "Mum called to say she’d saved a fish for Dad. I blurted out that he’d been dead for years. A pause, then the line went dead.", "我在班表上圈了个星期一，写上“回家吃饭”。写完才发现，这一格里已经有一行一样的字了。", "I tell Ning I’ll be there Monday evening. Her reply comes straight back. “Good. I’m making dinner plans.”"],
["两张纸", "Two notes", "姐昨晚在妈那儿过夜。她说妈一晚上起来三回，每回都去厨房拧一遍煤气灶的开关。", "Ning yawns through half her message. She stayed over last night. Three times she heard Mum’s slippers shuffle down to the kitchen and back.", "我把下周二和周四的晚班换掉，拍了张班表发给姐。她回了张泳池的课表，拿红笔圈了两个晚上。", "I trade away two evening shifts and send Ning my rota. She sends back the pool timetable with Tuesday and Thursday circled."],
["照片右下角","In the corner","妈把相机关了一下午。我打了两次电话，她都说忙。六点多，手机上跳出一张照片。是以前在裁缝铺里照的那张。","Mum turned off the camera all afternoon. Twice I called. Twice she said she was busy. Just after six she sends the old group photo from inside the shop.","那天是我按的快门。妈从抽屉里找了张我的一寸照，剪了半天，贴在合影右下角。“往边上挤挤，坐得下。”","I took that photo. Mum trimmed an old ID portrait of me and pasted it into the corner. “Move over a bit. There’s room.”"],
["五点交班","Five to five","还有五分钟交班。周经理抱着一摞单子往我这边走。我摸了摸裤兜，那颗扣子还在。","Five minutes to handover. Zhou is heading my way with a stack of work orders. I feel for the button in my pocket. Still there.","我把手机揣回兜里，跟那颗扣子搁在一块儿。下车到家还有一段路，我走过了从前放学的那道校门。","I put the phone in my pocket with the button. From the bus stop I walk past my old school gate."]
]
export const days=chapters.map(([title,en,,,end,after])=>[title,en,end,after])
export const chapterText=chapters.map(r=>r.slice(2,4))
export const sceneText=[
["我跟你姐下楼吃早饭了。家里没人了，你拍吧。", "好。妈，卧室也拍一张吗？", "拍吧。把床头柜也拍进去啊，我老把眼镜落在那儿。", "好，你们慢慢吃。我拍完了跟你说。", "行。你吃了没？我让你姐给你捎俩香菇包？", "Ning and I are out for breakfast. Go ahead and take the photos.", "Okay, Mum. The bedroom too?", "Yes. Get the bedside table in the picture. I keep leaving my glasses there.", "Take your time. I’ll text when I’m done.", "Have you eaten? Shall I send Ning over with some buns?"],
["你还记得我那串钥匙平时放哪儿吗？系了根红绳的。", "妈，你摸摸昨天那件外套的兜。", "有一把，是家里的。我要找的是开铺子那把。", "你是要去裁缝铺吗？", "是啊，罗姨说今天来拿裤子。我得赶在她前头开门。", "Have you seen my key? The one on the red string.", "Try your coat pocket.", "Found one. Oh, the red one was for the shop.", "Are you going to open the shop?", "Someone’s coming for their trousers. Oh, that key hasn’t worked in years."],
["放学了就在校门口那棵榕树底下等我，别跟同学乱跑啊。", "妈，我都上班多少年了。你听，是不是闹钟又响了？", "哎哟，我说呢，一听这铃声我就想去接你。", "妈，我今天自己回去。你不用特地跑一趟。", "那你过马路看着点车。书包背好，别老挎一个肩膀。", "School out? Wait by the big tree.", "Mum, I’m forty-two. Still picking me up?", "Forty-two or not, you still need an umbrella.", "I’m indoors and dry, Mum.", "Good. I always think of you when that alarm rings."],
["老陈，你那件蓝工服我补好了。明早上班记得穿啊。", "妈，是我。爸那件工服你还留着呢？", "是小远啊。留着呢，你爸这件料子好，就是右边袖口磨破了。", "妈，那件衣服是不是又磨破了右边袖口？", "是啊。你爸总拿右手抱你，你一犯困就揪他袖子。", "Chen, I’ve mended your sleeve.", "It’s Yuan. Dad’s blue work jacket?", "Oh, Yuan. Yes. He used that arm to carry you.", "The right sleeve again?", "Yes. You always picked at that patch when Dad held you."],
["刚才电话怎么断了？我还有句话没问呢。", "妈，刚才我话说重了。你想问什么？", "想问你周一回不回来吃饭。你姐说你那天不用值班。", "妈，刚才对不起啊。周一我回家吃饭，行吗？", "我就想问你这个。你坐我旁边，我给你挑鱼刺。", "Yuan, can you hear me?", "Sorry, Mum. That came out wrong.", "I heard you. I’ll put out your dad’s blue bowl. What about yours?", "I’ll be home for dinner Monday.", "I’ll write it down. Leave Dad’s blue bowl out, will you?"],
["你姐走之前看过煤气灶没有？我刚看了一遍，回屋又不放心了。", "我问问姐。妈，你昨晚是不是也惦记这个，没睡好？", "可不是嘛。得写两张纸提醒自己，灶边贴一张，门口再贴一张。", "妈，要不我给你写张纸贴在门上，出门前再看一眼？", "多写一张，灶旁边也贴上。字写大点啊。", "Did I already ask about the stove?", "Yes. Did you get any sleep?", "On and off. I’ll write two notes, one by the stove and one by the door.", "What did you want me to bring?", "A thick pen. I’ll write two reminders about the stove. One by it, one on the door."],
["裁缝铺那张合影我找着了。你仔细看看，找得着你自己吗？", "找不着。那天是我给你们拍的呀。", "你把右下角那块放大了瞧瞧。", "我只看见爸端着个大茶缸，旁边是你。还有我？", "有啊。你往右下角看，我昨儿才给你贴上去的。", "Look closely. Who’s missing?", "Me. I took the picture.", "Zoom in. Bottom right.", "Dad’s still got his mug in his hand.", "He wouldn’t put it down. Now find yourself."],
["快下班了吧？你到哪儿了？我好算着时间开火。", "五点交班。妈，我上车再告诉你，别下早了。", "行，那我先把你爱吃的茄子切好。", "快了。妈，家里还有黑线吗？我袖口掉了颗扣子。", "有。你把扣子收好啊，有一颗算一颗，省得我满盒子翻。", "What day is it, Yuan?", "Monday. My turn to do the dishes.", "Good. Your sister said the same thing.", "Still got any black thread, Mum?", "Yes. Wear the shirt over. I’ll take a look."]
]
export const familyLine=sceneText.map(r=>r[0]),familyEN=sceneText.map(r=>r[5]),sonLine=sceneText.map(r=>r[1])
export const ning=[
["妈跟我在楼下吃早饭。她非要给你买包子，你在店里吗？", "在呢，你到店里喊我一声，我出来拿。", "不用出来，我搁前台就走。你记得去拿啊。", "在。你要是顺路，给我带两个香菇的。", "还用你说？妈刚才点的就是香菇的。"],
["妈刚打电话找钥匙，还跟我说有人等着她开门。", "她也问我了。家里还有备用的吧？", "有，在我包里。她找的多半是铺子那把。", "罗姨最近是不是找过她？", "前两天在楼下碰见了，俩人聊了半天改裤脚的事。"],
["四点半了，妈是不是又要去学校接你？", "嗯，刚还让我在校门口那棵榕树底下等她。", "你记不记得，有回你跑去买冰棍，我跟妈找了你两条街。", "是啊。她是不是还留着以前那只闹钟？", "舍不得。上回我给她买了个新的，她又给我装回袋子里了。"],
["妈早上翻出爸的铝饭盒，问我怎么没给他装饭。我一下不知道说什么了。", "她刚才给我发语音，也把我当成爸了。", "上回你打电话过来，刚说了声“喂”，我都恍惚了一下。", "那个饭盒我记得妈拿来装线了？", "是啊。一打开全是线轴，她自己也笑了。"],
["刚跟妈说什么了？我打过去，她问我你是不是生气了。", "没生气。我嘴快，说爸早走了。", "我也说过。你等会儿跟她说说周一吃啥，她惦记着呢。", "我周一过去吃晚饭，你歇一晚上。", "真的啊？那我可约人了，你别临时变卦。"],
["游泳馆问我还续不续课。下周二晚上你能过来陪妈吗？", "能。周四晚上也行，你把课约上吧。", "你可记着啊，上回泳衣都换好了你才说要加班。", "你那课几点开始？我算下从站里过来要多久。", "七点半。你七点前能到就行。"],
["妈今天翻了一下午抽屉，非让我去买胶水。那张合影你看见了吧？", "看见了。她怎么还有我那张一寸照啊？", "装扣子的铁盒里翻出来的。底下还压着我的学生证呢。", "你站哪儿呢？我怎么没找着你？", "妈后面啊，扎俩辫子那个。你拍的时候还嫌我挡招牌。"],
["汤我给你们炖上了。妈说等你快到了再开火。你几点能走？", "五点。我吃完收拾，你放心去跟朋友吃饭。", "好。这回碗别又泡一晚上啊。", "交完班就走。还缺什么？我路上买。", "不用买。妈把水果都洗好了。你别又买一大袋回来。"]
]
export const memories=[
['铺子里的老照片','The shop photo','街坊的照片|最近拍的照片|角上粘着我的小照片','Neighbours|Recent print|My tiny portrait in the corner','那天我拿着相机。妈后来是怎么把我也放进照片里的？','I was behind the camera. How did Mum put me in the picture?'],
['钥匙','The key','新配的钥匙|常用的门钥匙|系着红绳的旧钥匙','A spare|House key|Old key on a red string','妈找的那串钥匙，系了根什么颜色的绳子？','How did Mum mark the old shop key?'],
['爸的工服','Dad’s jacket','刚做好的新衣|没有补过的袖口|右袖上那块补丁','New coat|Unmended sleeve|Patch on the right sleeve','爸老用一只胳膊抱我。哪儿磨得最快？','Dad carried me on one arm. Where did his jacket wear thin?'],
['四点半','Half past four','早班闹铃|午睡的闹铃|提醒接我放学的钟','Early shift|Nap timer|School pickup alarm','妈以前为什么把闹钟定在下午四点半？','What was the alarm for?'],
['出门前','Before going out','购物单|一张取衣单|两张手写的关火提醒','Shopping list|Receipt|Handwritten stove reminders','妈想了个什么办法，省得自己来回跑？','What did Mum write to save herself the walk?'],
['留个位置','A place at the table','自己吃|只摆两副碗筷|还给爸留着一副','Dinner alone|Two settings|A place for Dad too','妈总把蓝边碗留给谁？','Whose place did Mum want to keep?']
]
export {prompts,siblingAnswers} from './calls.ts'
export {work,brief,review,confirmed,reassign,hurry,transfer,insist,assignment} from './shift.ts'
