// A repair desk handles one short dispatch decision per shift.
const tasks=[
['上午派工','小陈，跑东湖那趟，谁离得近？','我看下师傅们的位置。','我接个家里电话，等会儿回您。','小林已经到东湖了。老许还在城西，派谁去？','让小林顺路去，我给他发门牌号。','让老许从城西赶过去。','老许过桥就得半小时，换个人吧。','行，我跟客户说十分钟左右到。'],
['改约','小陈，上午那户临时有事，想改时间。','我这儿有排班表，您说。','您先问问他几点在，我一会儿回。','他说三点才到家。两点和四点各空一档。','约下午四点吧，两点他还没回来。','那就约下午两点。','人家三点才回家，再往后排一档。','四点，记下了。你跟师傅说一声。'],
['领配件','小陈，老许在库房等着领货，你手头有单子吗？','有，我翻一下。','家里来了电话。让他等我一下。','客户说进水管没坏，只换排水管。你给库房报哪个？','拿排水管，旧的让老许带回来。','拿进水管。','报反了。坏的是往外排水那根。','好，老许拿上了。'],
['上门地址','小陈，下午那单地址有改动，你帮我对一眼。','您说，我来改。','等我回个电话再改，行吗？','原来写的三栋，客户刚确认是八栋，门牌还是六零一。','我改成八栋六零一。','三栋六零一，照旧。','栋号改了，门牌没动。你再看一眼。','对，省得师傅又跑错楼。'],
['晚班交接','小陈，晚班谁留下？我得把钥匙交过去。','我看今天的换班记录。','家里有点事，我过会儿回您。','小林请假，老许替他值晚班。钥匙交给谁？','给老许吧，我把值班电话也转给他。','放小林桌上吧。','小林今天不来，给替班的人。','行，我当面给他。'],
['送货','今天周六，库房关得早。小陈，帮我排一下最后一趟。','我正好在看路线。','等我几分钟，家里有个提醒。','城北那家三点关门，城南开到六点。车现在就出发，先去哪家？','先跑城北，城南放后面。','先跑城南。','城北三点就关了，来不及折回去。','成，我给司机打电话。'],
['晚间回访','小陈，今晚还有一户要回电话。','您把单号发我吧。','我在跟家里说话，稍后回您。','十七号说问题解决了，十九号还在等。你回哪家？','我给十九号打，十七号结单。','我再问问十七号。','十七号已经修好了，另一家还等着。','行，回完就收工，别在站里耗着了。'],
['交班','小陈，你五点要走是吧？手上还剩几单？','就一单，正在交接。','家里刚来消息，我稍后跟您交接。','老许已经出车了，小林在前台。最后那单你交给谁？','我交给小林，客户电话也写上。','我等老许回来再交。','老许得七点才回。交给前台，你就能走了。','行了，剩下的我们接着。你回去陪你妈吧。']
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
export const insist=['行，我先问下门牌号。','好，我再跟客户确认一遍。','我让老许先把车开到库房门口。','成，师傅还没出发。','你忙。我先把钥匙揣着。','好，司机在装车。','你先接，我把单号发过来。','你接吧，我就在前台。']
export const hurry=['东湖那户又来电话了，派谁？','客户还在线上，定几点？','小陈，老许等着签字呢。','师傅要出门了，到底几栋？','我得走了，钥匙给谁？','车到大门口了，先往哪边开？','小陈，今晚还差一通电话。','五点了，你手上那单给谁了？']
export const transfer=['我叫小林去了。东湖那张单子别再派了。','约了四点。客户那边我回过了。','排水管我签了字，老许拿走了。','我让师傅直接去八栋了。','老许刚好过来，我把钥匙给他了。','司机找我问路了。我叫他先去城北。','十九号我回过了，别再打了。','小林接了你的单。下回走前跟我说一声。']
