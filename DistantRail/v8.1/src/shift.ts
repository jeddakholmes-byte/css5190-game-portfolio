// A repair desk handles one short dispatch decision per shift.
const tasks=[
["上午派工", "陈远，东湖路有台冰箱坏了，客户怕冻的肉化了。十点前能不能让人过去一趟？", "我查下谁在附近。", "周经理，家里来电话了，等我两分钟。", "地址发工单里了。看看小林和老许谁离得近，让他先去。", "小林就在那条街上，我让他过去了。", "我让老许从城西赶过去。", "老许还得过桥呢。小林不就在那条街上吗？", "好，门牌号别忘了发他。"],
["改约", "文苑里修空调那家来电话了，上午家里没人。你给改到下午吧。", "好，我翻下下午的单。", "我这儿正接电话，您先问下她几点方便。", "她三点才能到。下午还剩俩空，你挑个合适的给她。", "给她排四点了，我一会儿给她回电话。", "我给她排到两点了。", "两点家里没人啊。你看下后面那档。", "行，跟师傅也说一声，别按原来的时间去了。"],
["领配件", "小陈，老许在库房呢，南街那台洗衣机到底换哪根管子？", "我看下他昨天留的检修记录。", "让他先装别的，我接个电话就来。", "他把进水管和排水管都写上了。你查查，别让他白跑一趟。", "排水的时候漏。我给库房发了领料单，拿一根排水管就行。", "给他拿进水管吧。", "我刚问了，放水进去的时候没事。再看看老许写的。", "好，我让老许拿上就走。"],
["上门地址", "小林到翠园了，敲了半天门没人应。你帮他核对一下门牌。", "好，我看下客户发的定位。", "我手里还有个电话，先让师傅别走远。", "客户刚补发了一条，楼栋填错了。改完给师傅发过去。", "是八栋六零一。改好了，发他了。", "三栋六零一没错啊，我再发他一遍。", "三栋他刚去过，没人。你点开新发的定位看看。", "找着了。师傅说已经进门了。"],
["晚班交接", "陈远，你发的值班表还是上周那张吧？我过来送钥匙，没见着小林。", "小林跟老许换过班，我查一下。", "钥匙先放您那儿，我马上回。", "请假单我转你了。你把今晚接电话的人改一下，钥匙也给他。", "查到了，今晚是老许。我把电话转给他了。", "还是给小林吧，我看表上写的他。", "表还没改呢，小林今天请假了。", "好，钥匙交他手里了。"],
["送货", "库房还有两家的配件没送，就剩一辆车了。你给排个先后吧。", "行，两家今天都有人收吧？", "让司机先装车，我等下把地址发过去。", "两家都有人，关门的点儿不一样。司机在门口等你消息。", "先跑城北，再去城南。地址我发了。", "我让他先去城南。", "先去城南再折回来，城北就下班了。", "收到。司机说现在就走。"],
["晚间回访", "小陈，我听前台说还有个客户等回电。你帮我看看漏了哪户？", "好，我跟今天的回访记录对一下。", "我这边还有个电话，完事我给他打。", "就剩十七号和十九号这两张了。有一家我中午打过，别再打扰人家。", "我给十九号回，十七号中午那笔已经记了。", "那我先打十七号。", "十七号那家已经说修好了，就剩另一家了。", "成，打完你就下班吧。"],
["交班", "陈远，五点不是要走吗？手里还有单子没交出去？", "还有一张等客户回电话的。", "我妈找我，我接完就来交单。", "别在这儿干等了。找个现在能接电话的，把单号和客户号码都给他。", "我交给前台小林了，他在等回电。", "我等老许回来交给他。", "老许七点才能回来。前台谁在？", "好，赶紧走吧。明天见。"]
]
const en=[
['Who’s closest to East Lake?','Let me check.','Family call. I’ll get back to you.','Lin is at East Lake. Xu is across town. Who goes?','Send Lin.','Send Xu.'],
['A customer needs to reschedule.','I have the rota.','Give me a moment.','They get home at three. Two or four?','Four.','Two.'],
['Xu needs a part.','Which one?','I’ll call back.','Only the drain hose is broken. What do we need?','Drain hose.','Inlet hose.'],
['Can you update this address?','Go ahead.','Give me a minute.','It’s flat 601, building 8, not building 3.','Building 8, flat 601.','Building 3, flat 601.'],
['Who gets the keys tonight?','Checking.','Can I get back to you?','Xu is covering for Lin. Who gets the keys?','Xu.','Lin.'],
['One last delivery run.','I have the route.','One moment.','North closes at three. South closes at six. Which first?','North.','South.'],
['One callback left.','Which one?','Can I call back?','Job 17 is done, 19 is waiting. Who do you call?','Job 19.','Job 17.'],
['Can you hand over before five?','One job left.','I’ll be right back.','Xu is out, Lin is at the desk. Who can take the job now?','Lin.','Xu.']
]
export const brief=tasks.map(t=>t.slice(1,7)),assignment=tasks.map(t=>t[0]),reassign=assignment
export const work=brief.map((r,d)=>r.flatMap((s,i)=>[s,en[d][i]]))
export const review=tasks.map(t=>t[7]),confirmed=tasks.map(t=>t[8])
export const insist=['行，我先问下门牌号。','好，我再跟客户确认一遍。','我让老许先把车开到库房门口。','行，我让他在楼下等一会儿。','你忙。我先把钥匙揣着。','好，司机在装车。','你先接，我把单号发过来。','你接吧，我就在前台。']
export const hurry=['东湖那户又来电话了，派谁？','客户还在线上，定几点？','小陈，老许等着签字呢。','小林还在楼下，到底几栋？','我得走了，钥匙给谁？','车到大门口了，先往哪边开？','小陈，今晚还差一通电话。','五点了，你手上那单给谁了？']
export const transfer=['我叫小林去了。东湖那张单子别再派了。','约了四点。客户那边我回过了。','排水管我签了字，老许拿走了。','我让师傅直接去八栋了。','老许刚好过来，我把钥匙给他了。','司机找我问路了。我叫他先去城北。','十九号我回过了，别再打了。','小林接了你的单。下回走前跟我说一声。']
