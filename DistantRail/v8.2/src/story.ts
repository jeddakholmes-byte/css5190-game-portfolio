// Each call has two possible responses. A chapter never assumes a random object appeared.
export const chapters=[
["两个香菇包", "Two mushroom buns", "我叫陈远，四十二岁，在家电维修站排班。妈查出阿尔茨海默病以后，还是想住在自己家。上周她找不到钥匙，我举着电话陪她找了快一个钟头。", "I’m Chen Yuan, 42. I schedule repair calls. Mum wants to keep living at home despite her Alzheimer’s. Last week we spent an hour on the phone looking for her keys.", "我刚跟妈说拍完了，前台的小姑娘就拎着个塑料袋过来了。袋口打了两个死结，一摸还烫手。", "I text Mum that I’ve finished all seven rooms. Her reply comes straight back."],
["红绳", "Red string", "家里的相机头一回发来提醒，说有几样东西换了地方。我正翻昨天拍的照片，妈发来一条消息。", "I’ve just sent Lin his morning jobs when the first alert comes in from home. Mum has already messaged me.", "姐从针线盒里翻出了那串钥匙。铺子换了锁，钥匙早就打不开门了。妈嫌绳子旧，又给它编了根红的。", "Ning found the keys in Mum’s sewing box. They changed the lock at the shop years ago. Mum still rebraided the red string."],
["四点半", "Half past four", "小时候，每天下午四点半，妈就把裁缝铺交给隔壁的罗姨，骑车去学校接我。今天刚到四点半，手机响了。", "When I was little, Mum stopped sewing at half past four. Aunt Luo watched the shop while Mum cycled to school to get me. Today, right on cue, a message.", "我问姐，妈床头那只闹钟还准吗？姐说，快了七分钟。妈自己调的，怕赶不上接我放学。", "“Does that clock still keep time?” I ask Ning. “Seven minutes fast. Mum set it that way so she’d never be late.”"],
["右袖口", "The right cuff", "午休，我摸到兜里那颗扣子。早上从衬衫袖口掉下来的，还想着让妈帮我钉回去。她正好发来一条语音，开口却喊了声老陈。爸已经走了六年。", "At lunch I check my cuff. The loose button is still in my pocket. Mum’s voice message starts with Dad’s name. He died six years ago.", "妈说爸以前总用右手抱我，袖口磨破了好几回。我顺口问她，扣子怎么钉才结实？她教到一半才想起来问：“你手边有针吗？”", "Mum tells me Dad always carried me on his right arm. His cuff wore through again and again. Halfway through teaching me to sew a button, she asks, “Have you even got a needle?”"],
["蓝边碗", "The blue bowl", "刚才妈在电话里说：“蓝边那只碗给你爸留着，他用惯了。”我没忍住，回了句：“妈，爸都走了多少年了。”那头静了一会儿，电话就断了。", "“Leave the bowl with the blue rim for your dad,” Mum said on the phone. “It’s his favourite.” I blurted out that he’d been dead for years. A pause, then the line went dead.", "我往班表上写了句“周一回家吃饭”。写到一半才看见，底下已经有一行一模一样的字。", "I tell Ning I’ll be there Monday evening. Her reply comes straight back. “Good. I’m making dinner plans.”"],
["两张纸", "Two notes", "姐昨晚睡在妈那儿。她说妈一晚上起来三回。拖鞋声从卧室响到厨房，停一会儿，又原路回来。", "Ning yawns through half her message. She stayed over last night. Three times she heard Mum’s slippers shuffle down to the kitchen and back.", "我跟同事换了班，下周二、周四晚上我去陪妈。姐把泳课的预约截图发了过来。两堂课，都约上了。", "I trade away two evening shifts and send Ning my rota. She sends back the pool timetable with Tuesday and Thursday circled."],
["照片右下角", "In the corner", "妈把相机关了一下午。我打了两次电话，她都说忙。六点多，她发来一张老照片。春华裁缝铺开张那天，是我给大伙儿照的。", "Mum turned off the camera all afternoon. Twice I called. Twice she said she was busy. Just after six she sends the old group photo from inside the shop.", "妈从装纽扣的铁盒里翻出一张我的一寸照，沿着肩膀剪下来，贴在了合影的右下角。她说：“往边上挤挤，坐得下。”", "I took that photo. Mum trimmed an old ID portrait of me and pasted it into the corner. “Move over a bit. There’s room.”"],
["五点交班", "Five to five", "还有五分钟交班。周经理抱着一摞单子往我这边走。我摸了摸裤兜，那颗扣子还在。", "Five minutes to handover. Zhou is heading my way with a stack of work orders. I feel for the button in my pocket. Still there.", "下车到家还有一段路。我经过小学门口，榕树还在。兜里那颗扣子硌着手，我一路捏到家。", "I put the phone in my pocket with the button. From the bus stop I walk past my old school gate."]
]
export const days=chapters.map(([title,en,,,end,after])=>[title,en,end,after])
export const chapterText=chapters.map(r=>r.slice(2,4))
export const sceneText=[
["我跟你姐下楼吃早饭了。家里没人，你拍吧。", "好。妈，卧室也拍一张吗？", "拍吧。床头柜也给我拍进去啊，我老把眼镜落在那儿。", "行。你们慢慢吃，我拍完了跟你说。", "你吃了没？要不让你姐给你捎俩香菇包？", "Ning and I are out for breakfast. Go ahead and take the photos.", "Okay, Mum. The bedroom too?", "Yes. Get the bedside table in the picture. I keep leaving my glasses there.", "Take your time. I’ll text when I’m done.", "Have you eaten? Shall I send Ning over with some buns?"],
["小远，你记不记得我那串钥匙放哪儿了？系红绳的那串。", "妈，你摸摸昨天那件外套的兜。", "是有一把，可这是家里的。我找的是开铺子那把。", "你找的是裁缝铺那把？", "对呀，罗姨今天来拿裤子。我得早点去开门。", "Have you seen my key? The one on the red string.", "Try your coat pocket.", "Found one. Oh, the red one was for the shop.", "Are you going to open the shop?", "Someone’s coming for their trousers. Oh, that key hasn’t worked in years."],
["放学了就在校门口那棵榕树底下等我啊，别乱跑。", "妈，我在维修站上班呢。是不是床头的闹钟又响了？", "哎哟，是。每回一听这铃声，我就想起该去接你了。", "妈，今天我自己回去，你不用跑一趟。", "那过马路看着点车。书包好好背，别老挎一个肩膀。", "School out? Wait by the big tree.", "Mum, I’m forty-two. Still picking me up?", "Forty-two or not, you still need an umbrella.", "I’m indoors and dry, Mum.", "Good. I always think of you when that alarm rings."],
["老陈，你那件蓝工服补好了。明早上班记得穿啊。", "妈，是我，小远。爸那件蓝工服你还留着啊？", "哦，小远啊。留着呢，料子好，就是右边袖口磨破了。", "妈，我是小远。你又给爸补袖口了？", "嗯。你爸老拿右胳膊抱你。你一犯困就揪他袖子。", "Chen, I’ve mended your sleeve.", "It’s Yuan. Dad’s blue work jacket?", "Oh, Yuan. Yes. He used that arm to carry you.", "The right sleeve again?", "Yes. You always picked at that patch when Dad held you."],
["刚才怎么断了？我还有句话没问呢。", "妈，刚才我话说重了。你想问什么？", "想问你周一回不回来吃饭。你姐说你那天能按点下班。", "妈，对不起啊。周一我回家吃饭，行吗？", "我就想问你这个。回来吧，坐我边上。", "Yuan, can you hear me?", "Sorry, Mum. That came out wrong.", "I heard you. I’ll put out your dad’s blue bowl. What about yours?", "I’ll be home for dinner Monday.", "I’ll write it down. Leave Dad’s blue bowl out, will you?"],
["你姐走的时候看过煤气灶没有？我刚看了一遍，回屋又不放心了。", "我问问姐。妈，昨晚也是惦记这个，没睡好？", "可不是嘛。得写两张纸提醒自己，灶边贴一张，门口再贴一张。", "妈，我写张“记得关火”贴门上吧？换鞋的时候就能看见。", "那多写一张，灶台旁边也贴上。字写大点。", "Did I already ask about the stove?", "Yes. Did you get any sleep?", "On and off. I’ll write two notes, one by the stove and one by the door.", "What did you want me to bring?", "A thick pen. I’ll write two reminders about the stove. One by it, one on the door."],
["我把铺子开张那天的合影找出来了。你看看，能找着你自己吗？", "哪儿能啊，那天是我给你们拍的。", "你把右下角放大了再看看。", "我看见爸端着个大茶缸，你就站他边上。还有我？", "有啊，往右下角看。我刚把你贴上去。", "Look closely. Who’s missing?", "Me. I took the picture.", "Zoom in. Bottom right.", "Dad’s still got his mug in his hand.", "He wouldn’t put it down. Now find yourself."],
["快下班了吧？你到哪儿了？我好算着时间开火。", "五点交班。等我上车了给你打电话，到时候再炒菜吧。", "行，那我先把你爱吃的茄子切好。", "快了。妈，家里还有黑线吗？我袖口掉了颗扣子。", "有。你把扣子带回来啊，省得我满盒子翻。", "What day is it, Yuan?", "Monday. My turn to do the dishes.", "Good. Your sister said the same thing.", "Still got any black thread, Mum?", "Yes. Wear the shirt over. I’ll take a look."]
]
export const familyLine=sceneText.map(r=>r[0]),familyEN=sceneText.map(r=>r[5]),sonLine=sceneText.map(r=>r[1])
export const ning=[
["妈非要给你买包子。你在维修站吗？", "在。你到了喊我，我出来拿。", "不用出来，我放前台就走。你记得去拿。", "在呢。还有香菇馅的吗？", "就知道你要问这个。妈给你买了俩。"],
["妈刚给我打电话，说要去铺子开门。她也找你了？", "嗯，找那串红绳钥匙。家里大门你有备用钥匙吧？", "有，在我包里呢。我一会儿过去陪她找。", "找了。罗姨这两天来过吗？", "前天在楼下碰见的，俩人聊了半天怎么改裤脚。"],
["妈是不是又说要去接你放学？", "嗯，还叫我在榕树底下等。", "有回你跑去买冰棍，我跟妈找了你两条街。记得吧？", "是啊，她那只闹钟还用着呢？", "用着呢。我买的新的，她又给我装回袋子里了。"],
["妈早上翻出爸的铝饭盒，问我怎么没给他装饭。我一下不知道说什么了。", "她刚才给我发语音，也把我当成爸了。", "上回你打电话过来，刚说了声“喂”，我都恍惚了一下。", "那个饭盒我记得妈拿来装线了？", "是啊。一打开全是线轴，她自己也笑了。"],
["你跟妈说什么了？她刚问我你是不是生气了。", "没生气。她说给爸留碗，我又没忍住，提醒她爸不在了。", "我也说过。等会儿你再陪她聊聊晚饭吃什么吧。", "我话说急了。周一我回去陪她吃饭，你也歇一晚。", "那我可约朋友了啊。你别又临时加班。"],
["游泳馆催我续课了。下周二晚上你能去陪妈吗？", "能，周四我也能去。两节都约上吧。", "你可记着啊。上回泳衣都换好了，你才说要加班。", "你几点上课？我算算从维修站过去要多久。", "七点半。你七点前到，我就来得及。"],
["妈今天翻了一下午抽屉，非让我去买胶水。那张合影你看见了吧？", "看见了。她怎么还有我那张一寸照啊？", "装扣子的铁盒里翻出来的。底下还压着我的学生证呢。", "你站哪儿呢？我怎么没找着你？", "妈后面啊，扎俩辫子那个。你拍的时候还嫌我挡招牌。"],
["汤炖上了。妈说等你快到了再炒菜。你几点能走？", "五点。吃完我收拾，你放心去跟朋友吃饭。", "好。这回碗别又泡一晚上啊。", "交完班就走。还缺什么？我路上买。", "什么都不缺。水果都洗好了，别又拎一大袋回来。"]
]
export const memories=[
['铺子里的老照片','The shop photo','爸妈年轻时的合影|我和妈最近拍的照片|我的一寸照','Mum and Dad|A recent photo of us|My tiny portrait','铺子开张那天的合影，妈在右下角贴了什么？','What did Mum paste into the corner of the shop photo?'],
['钥匙','The key','蓝色|白色|红色','Blue|White|Red','妈找的那串钥匙，系了根什么颜色的绳子？','What colour was the string on the shop key?'],
['爸的工服','Dad’s jacket','左边的袖口|两边都没磨破|右边的袖口','Left cuff|Neither cuff|Right cuff','爸老用一只胳膊抱我。哪儿磨得最快？','Dad carried me on one arm. Where did his jacket wear thin?'],
['四点半','Half past four','去阳台收衣服|去菜市场买菜|提醒自己去接我放学','Bring in laundry|Buy groceries|School pickup alarm','妈以前为什么把闹钟定在下午四点半？','What was the alarm for?'],
['出门前','Before going out','把菜写在购物单上|把取衣单夹在门上|写两张关火的纸条','Shopping list|Receipt|Handwritten stove reminders','妈想了个什么办法，省得自己来回跑？','What did Mum write to save herself the walk?'],
['留个位置','A place at the table','给姐姐|给我|给爸爸','My sister|Me|Dad','妈总把蓝边碗留给谁？','Whose place did Mum want to keep?']
]
export {prompts,siblingAnswers} from './calls.ts'
export {work,brief,review,confirmed,reassign,hurry,transfer,insist,assignment} from './shift.ts'
