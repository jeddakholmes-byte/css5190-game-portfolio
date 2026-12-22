// Each call has two possible responses. A chapter never assumes a random object appeared.
export const chapters=[
['先试一回','A test run','我叫陈远，四十二，在家电维修站排班。妈得了阿尔茨海默病。上星期她出门买菜，锅还在火上。她想留在自己家。我们商量好，装台滑轨相机。家里有变化，手机就提醒我。','I’m Chen Yuan, 42. I schedule appliance repairs. Mum has Alzheimer’s. Last week she went shopping with a pot still on the stove. She wants to stay in her own home. Together we chose a camera on a ceiling rail.','姐把相机停回充电座。妈拿过手机试了两次，学会了怎么把镜头关上。她说，行，就这么办。','Ning parked the camera. Mum tried the privacy switch twice. “All right. This I can live with.”'],
['门口那把钥匙','At the door','我刚给师傅们分完上午的活，手机第一次弹出家里的提醒。自动巡看的相机发现东西动过，分不清是妈自己挪的，还是出了事。姐在楼下，等我看一眼。','The first alert arrives as I finish the morning rota. The camera can spot changes but can’t tell what matters. Ning is downstairs.','我给妈打过去。她又问了一遍钥匙在哪儿。这次我没说“刚告诉过你”，陪她摸了一遍外套口袋。','She asked about the key again. This time I stayed on the phone while she checked her pockets.'],
['四点半','Half past four','电话刚挂，妈又打来，问我带伞没有。小时候一下雨，她就来校门口接我。隔着维修站的玻璃，我看见外头出了太阳。','Mum calls back to ask about my umbrella. She used to meet me outside school in the rain. Through the workshop window I can see bright sunshine.','我把闹钟响的事告诉姐。她说，那是妈从前接我放学的点，这么多年一直没舍得改。','Ning recognised the alarm. Mum still keeps it set for the end of my school day.'],
['袖口','The cuff','午休。姐说妈今天把我的名字叫成了爸的名字。爸走了六年，她有时记得，有时还会把他的工服翻出来。','On my break Ning tells me Mum called me by Dad’s name. He died six years ago. Some days she still looks for his work jacket.','妈在电话里教我锁边，细细讲了三遍。前两遍我只说“嗯”。第三遍，我真找了根线。','Mum explained the stitch three times. The third time I actually went looking for thread.'],
['照旧摆吗','As usual?','下午交班前，妈问我晚上几个人吃饭。我脱口说“爸早就不在了”。电话里突然没声了。我正要再拨，家里的提醒来了。','Before handover Mum asked how many for dinner. “Dad’s been gone for years,” I blurted. Silence. Just as I call back, the camera checks in.','姐说：“我也有说急了的时候。下回你先听听，她想问的是不是你回不回来。”','“I lose patience too,” Ning said. “Maybe what she wanted to know was whether you’d come home.”'],
['两张纸','Two notes','这周我值周末班。姐发来一条语音，话说到一半打了个大哈欠。她昨晚住在妈那儿，听见妈起来三回，去厨房看火关没关。','I’m on weekend duty. Ning yawns through her voice message. She stayed over and heard Mum get up three times to check the stove.','我跟姐对了班表。下周二和周四，我下班直接过去。她把搁了两个月的游泳课又约上了。','We sorted our shifts. I’ll take Tuesday and Thursday evenings. Ning finally booked another swimming lesson.'],
['别把我拍进去','Out of frame','今天我值晚班。姐说，妈把相机停了一下午。她不喜欢我们每次打电话，头一句都是“你没事吧”。刚才她自己又打开了。','I’m on the late shift. Mum parked the camera all afternoon. She’s tired of every call starting with “Are you all right?” She just turned it back on.','我翻出一张裁缝铺的老照片。右下角贴着一张我的证件照。妈说：“那天你举着相机呢，总不能少了你。”','In the corner of an old shop photo Mum had stuck my ID picture. “You took the photo. I couldn’t leave you out.”'],
['等我下班','After my shift','今天轮到我陪妈吃饭。五点交班，周经理还在等我回话。相机又发来了提醒。这一回，我先接了妈的电话。','It’s my turn to bring dinner. I hand over at five. Zhou needs an answer and the camera has sent another alert. This time I take Mum’s call first.','我把手机放进口袋。回家的路上，我想起这星期妈在电话里说的几件小事。','I put my phone in my pocket. Walking home I remember the little things Mum told me this week.']
]
export const days=chapters.map(([title,en,,,end,after])=>[title,en,end,after])
export const chapterText=chapters.map(r=>r.slice(2,4))
export const sceneText=[
['小远，那小东西刚从我头顶溜过去。你在看呢？','妈，先拍七间屋，给相机留个对照。拍好就停。','那我跟你姐去买早点。拍完了你给我说一声。','还没。你按一下绿键，我拍几张空屋子，以后好对照。','按了。亮了吧？我跟你姐出去走一圈。','Yuan, that thing just rolled over my head. Can you see me?','I’ll photograph the seven rooms. It’ll alert me when things change.','Ning and I will get breakfast. Tell me when you’re done.','Press green, Mum. I need a picture of each empty room.','There. Is it on? We’ll go for a walk.'],
['你见我那串钥匙没？红绳的。','妈，先摸摸外套兜。','有一把。哎，红绳那把是铺子的，早换锁了。','你说的是铺子那把，还是家里的？','我这一着急就混了。家里的在兜里呢。','Have you seen my key? The one on the red string.','Try your coat pocket.','Found one. Oh, the red one was for the shop.','The shop key or the house key?','I get them mixed up. The house key’s in my pocket.'],
['放学了吧？你在榕树底下等妈。','妈，我是小远。今天我在上班，没在学校。','哦……刚才闹钟一响，我就去找书包了。','别急，我在屋里呢，没淋着。','那就好。四点半一响，我就惦记你。','School out? Wait by the big tree.','Mum, it’s Yuan. I’m at work today.','Oh. The alarm rang and I went looking for your schoolbag.','I’m indoors and dry, Mum.','Good. I always think of you when that alarm rings.'],
['老陈，你那袖口我补好了。','妈，是我。爸那件蓝灰的工服？','小远啊。是啊，你爸老拿那只胳膊抱你。','又是右边吧？','对。你小时候趴在你爸胳膊上，净揪那块补丁。','Chen, I’ve mended your sleeve.','It’s Yuan. Dad’s blue work jacket?','Oh, Yuan. Yes. He used that arm to carry you.','The right sleeve again?','Yes. You always picked at that patch when Dad held you.'],
['小远？刚才电话怎么断了？','妈，我刚才说话太冲了。你想吃什么？','我就想问你，这个礼拜能不能回来吃顿饭。','妈，我下周一回来，陪你吃饭。','那我记下来。你爸那个蓝边碗，还给他摆着吧。','Yuan? Did we get cut off?','Sorry I snapped. What would you like for dinner?','I just wanted to know if you could come home this week.','I’ll be home for dinner Monday.','I’ll write it down. Leave Dad’s blue bowl out, will you?'],
['小远，我是不是又问过你，火关了没？','问过。咱再看一眼，我陪你。','行，等看过了，我就在“关火”那张纸上打个勾。','妈，咱们想个法子，省得你老来回跑。','我写两张，一张贴灶边，一张贴门口。','Did I already ask about the stove?','Yes. Let’s check again together.','Then I’ll tick the note once we know.','Let’s find a way to save you the walk.','Two notes. One by the stove, one by the door.'],
['你能不能也问问我今天做了什么？','那我问问，今天又给谁改衣裳了？','你姐的裤脚，放了半寸。还有你那张小照片，我重新粘好了。','那你先说，我今天不催你。','我找着一张铺子的老照片。你那张小的，胶都快掉了。','Could you ask what I made today for once?','What came into the shop today, Mum?','Ning’s trousers needed letting down. And I fixed your photo.','Tell me. I’ve got time.','I found the old shop picture. Your little photo came loose.'],
['小远，今天星期几？','星期一。说好今天我去你那儿。','嗯。来的时候带把葱。哎，你不吃葱，算了。','妈，晚上你给我留个位子。','留着呢。你别光顾着工作，又拿饼干当饭。','What day is it, Yuan?','Monday. I promised to come over.','Bring spring onions. Oh, you hate them. Never mind.','Save me a seat tonight.','I have. Don’t make a meal of biscuits again.']
]
export const familyLine=sceneText.map(r=>r[0]),familyEN=sceneText.map(r=>r[5]),sonLine=sceneText.map(r=>r[1])
export const ning=[
['我陪妈买早点去了。相机是她自己挑的，绿键接通，灰键就停。','她知道谁能看吗？','知道。昨晚还问过我，你们经理可看不见吧。','我在站里，白天有提醒我先看。','行，我在附近。得进屋的事你叫我。'],
['妈问了我三遍钥匙在哪。别急着叫她再想想。','妈刚才也问我了。家里那把在她兜里。','找着了就好。她老惦记着回铺子开门。','姐，备用钥匙在你那儿吧？','在，我昨天试过了，能开。'],
['她又说要去接你了吧？我陪她坐会儿。','她还记得校门口那棵树。','那会儿我也在。你出来先找妈，从来不找我。','姐，四点半的闹钟还响着？','嗯。她说这个钟走得最准，别给她换。'],
['妈早上问我爸上哪班。我一下没接上话。','刚才妈把我叫成爸，我也愣了一下。','她后来自己说，哦，今天不用去厂里了。','那件工服你留着吧。','留着呢。右边袖口，妈用你旧校服的布补过。'],
['刚才妈问你还回不回来。','刚才我跟妈说话太急，提起爸了。','我知道。我头回也跟她掰扯了半天。','周一晚上我去，换你歇歇。','这回说好啊。我想跟朋友出去吃顿饭。'],
['我想周二晚上去游个泳。你那天能早点走吗？','你周二去游泳吧，周二周四我来。','那我今天就去把课续了。','把你下周的班表给我看看？','我发了。空白的晚上你挑两天，我就能去。'],
['今天我俩把相机关了半天。妈说想安安静静做条裤子。','下次打电话我先问她想不想开。','嗯。她要是不想开，我就上去坐一会儿。','姐，你那裤子改好了没？','刚试了。还别说，她一眼就看出我两条腿不一样长。'],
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
