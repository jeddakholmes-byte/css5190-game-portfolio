import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const read=n=>JSON.parse(fs.readFileSync('qa/results/'+n+'.json'))
const first=read('campaign'),mixed=read('campaign-again'),retake=read('retake'),motion=read('7.1-mixed')
assert(retake.originalPreserved&&retake.cancel&&retake.replace&&retake.count===1&&retake.pause)
assert.deepEqual(retake.errors,[])
assert.deepEqual(read('animation').errors,[])
assert(motion.summary.total[0]>500)
const assets=read('assets'),hints=read('hints'),poses=read('compare'),replay=read('replay'),input=read('input-7'),folio=read('folio')
const earlier=read('campaign-first')
for(const data of [earlier,first]){
 assert.deepEqual(data.errors,[])
 assert.equal(data.days.length,8)
 assert.equal(data.days[7].trust,28)
 assert.equal(data.days[7].jobs,8)
 assert.equal(data.days[7].safe,6)
 assert.equal(new Set(data.log.map(r=>r[1])).size,28)
 assert.deepEqual(data.days.map(r=>r.photos),[7,3,3,4,4,4,5,5])
}
assert.equal(mixed.log.length,5)
assert.deepEqual(mixed.errors,[])
assert.equal(hints.passes.length,56)
assert.deepEqual(hints.errors,[])
assert.equal(hints.a.level,1)
assert.equal(hints.c.level,2)
assert.equal(hints.draft.id,24)
assert.equal(input.length,7)
assert.equal(replay.endings.length,3)
assert.equal(replay.tested,56)
assert.deepEqual(replay.clearance.collisions,[])
assert.deepEqual(replay.errors,[])
assert.equal(poses.length,110)
assert(poses.every(p=>!p[1]))
const path='The-Distant-Rail-V7.1.html'
const bundle=fs.readFileSync(path)
assert(!bundle.includes('window.observe=')&&!bundle.includes('window.testHints='))
const family=read('family')
assert(family.all===56&&family.alerted===14&&family.unread&&family.photo&&family.paused===65)
const hash=createHash('sha256').update(bundle).digest('hex')
const phaseNames={all:'整段',travel:'移动',baseline:'拍底图','move+zoom':'移动并变焦','move+phone':'移动并读手机',mirror:'镜面',aim:'转动取景',zoom:'放大',shutter:'拍摄',chat:'手机聊天',work:'工作消息',recap:'换天',memory:'回廊',album:'相册'}
function timing(data){
 return ['| 阶段 | 帧数 | 平均 FPS | P95 毫秒 | P99 毫秒 | 最长毫秒 | 超过 50 毫秒 |','|---|---:|---:|---:|---:|---:|---:|',...Object.entries(data.summary).map(([k,x])=>[phaseNames[k]||k,x.n,x.fps,x.p95,x.p99,x.max,x.over50].join(' | '))].join('\n')
}
const report=`# 遥望之轨 V7.1 实测记录

[试玩](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/)　[操作说明](README.md)　[素材说明](ASSETS.md)

本地桌面 Chrome，Playwright 自动操作。通关测试使用额外的只读观察器获取轨道位置、目标方向和日程，用键鼠移动、变焦、拍照、回消息和选择回忆，未启用开发者辅助。它能检验操作和流程，不能代表初次游玩的找物耗时或玩家对故事的理解。单项测试可直接设置事件、时间和机位。发行文件不含测试入口。

## 两轮八天通关，含剧透

[初轮记录](qa/results/campaign-first.json)覆盖 ${earlier.log.length} 处变化。修正第六天的对话和结局中相框位置后，重新随机抽取并完成第二轮。下表和截图为第二轮。

按天完成七间房留底、28 个随机变化与八次工作消息，走过回忆走廊，达成「到家了」。返回标题后核对 28 张图鉴缩略图，刷新并重开游戏，再从暂停页回到标题，核对已收录项目。

| 天 | 事件编号 | 保存数 | 误拍 | 家中经过秒数 |
|---|---|---:|---:|---:|
${first.days.map(d=>'| '+d.day+' | '+(d.ids.join('、')||'七张底图')+' | '+d.photos+' | '+d.tries+' | '+d.elapsed.toFixed(1)+' |').join('\n')}

[通关记录](qa/results/campaign.json)　[图集](qa/results/journey.jpg)　[结局](previews/final/ending.jpg)　[收录后](previews/final/collected.jpg)

[第一天重拍](qa/results/retake.json)核对选片时的两张照片，取消后原图不变，确认后相册使用新图，同一房间只记一次。Esc 暂停后检查鼠标解锁，并点击提示、静音、继续和回到标题。[选片](previews/retake.jpg) · [暂停页](previews/pause.jpg)

## 巡看与家人消息

[开场](previews/opening.jpg)　[周经理通知](previews/manager.jpg)　[姐姐收到照片](previews/priority.jpg)　[自动联络测试](qa/results/family.json)

核对 56 项与家人的对话配对。其中 ${family.alerted} 项需要现场协助，测试发送后姐姐是否收到对应消息，普通变化不主动打断她。在 ${family.sizes.map(s=>s.join('×')).join('、')} 四种窗口下检查未读数字、通知和回复按钮的位置与点击区域。实测在姐姐对话里收到维修站的第一条消息，工作回复时限停在 65 秒。点击通知处理工作后，返回妈妈的对话仍能发出原照片。另测经理的延期消息到达时，照片草稿与未读标记同时保留。

## 提示、工作与镜头

- [提示测试](qa/results/hints.json)覆盖 8 天各两个开场分支，自动提示开关、误拍触发、相册停时、姐姐聊天期间的工作时限、延期、照片草稿、提示重置及 56 个带路机位的命中。第 24 项测试累计搜索 ${hints.a.search.toFixed(1)} 秒提示房间，${hints.c.search.toFixed(1)} 秒提示具体位置，按 H 后到达换鞋凳。暂停计时及消息缓冲会拉长实际等待时间。
- [第一层](previews/hint.jpg)　[第二层](previews/hint2.jpg)　[主动带路](previews/guide24.jpg)
- [七组收起手机](qa/results/input-7.json)覆盖按钮、P、Esc、背景点击及指针重锁后的位移，包含额外延迟 480 毫秒送入的 315 像素垂直位移。检查收起前后与回中输入后的俯仰角、水平角相同，稍后可正常转动。
- 轨道验证覆盖 45 个停靠点、873781 个模拟帧，另测 334 次分岔转向，含 68 次稍晚转向和 30 次直角弯。[52 段轨道检查](qa/results/clearance.json)没有检测到相机与范围内物件相交。[110 个视角对照](qa/results/compare.json)比较正常渲染与全场景参考图，未检测到超阈值像素差异。
- [单项回放](qa/results/replay.json)验证 56 项的普通拍摄、近拍、草稿找回和发送。另用脚本走通 A、B、C 三种结局，测试工作延期、更正、催办、超时、续玩、末张照片和存档隔离。[图鉴测试](qa/results/folio.json)含 5000 组连续两轮抽取和 560 次只缺一项的抽取，第二轮平均新增 ${folio.newInSecond.mean.toFixed(2)} 项。
- 用 F2 逐项切换 56 个目标并返回。发布文件实测相册照片宽 1440 像素，切换画质和暂停恢复后的会话正常。

## 性能

Chrome 1440 × 900，统计进入游戏后的 requestAnimationFrame 间隔。八天通关包含自动截屏、跨天存档、切换消息及图鉴。P95 表示 95% 的帧间隔不超过该值。

${timing(first)}

[第八天单独测试](qa/results/campaign-again.json)固定浴缸、工服、汤锅、钥匙和定时器，经过两面镜子，移动中转向、变焦、收发消息，停稳后拍照。此轮不截屏。共 ${mixed.summary.all.n} 帧，超过 50 毫秒的有 ${mixed.summary.all.over50} 帧。

${timing(mixed)}

[高像素比测试](qa/results/7.1-mixed.json)在正式离线版同时移动鼠标和滚轮，经过七个房间、两处镜面并返回浴室。平均 ${motion.summary.total[1]} FPS，P95 ${motion.summary.total[2]} 毫秒，最长 ${motion.summary.total[4]} 毫秒。仅代表测试设备，不能保证任意硬件或视角都无卡顿和穿模。

## 画面核对

[动画检查](qa/results/animation.json)核对开场滑轨位移、标题光影与尘埃动画，连续采样开合窗帘和开关灯时的画布亮度，切换语言再返回标题。

[房间和细节](qa/results/rooms.jpg)　[56 项缩略总览](qa/results/changes.jpg)　[素材清单](qa/results/assets.json)　[纹理索引](qa/results/materials.jpg)

解码 ${assets.counts.source} 张独立源图、${assets.counts.embedded} 张模型内嵌源图和 ${assets.counts.release} 张发行贴图。检查 ${assets.meshes.length} 份源模型及发行模型的缓冲区、贴图引用、三角形索引。三份单色贴图为同一本书页的粗糙度数据。窗外使用两张生成的场景图，存在视角偏移和时段调光。极端放大仍受图片分辨率限制。

${['客厅','厨房','走廊','卧室','浴室','书房','缝纫间'].map((n,i)=>'['+n+'近景](previews/room'+i+'.html)').join('　')}

发行文件 SHA-256

${hash}
`
fs.writeFileSync('QA.md',report)
console.log('QA report complete',hash)