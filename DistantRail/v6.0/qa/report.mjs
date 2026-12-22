import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const read=n=>JSON.parse(fs.readFileSync('qa/results/'+n+'.json'))
const first=read('campaign'),clean=read('campaign-clean'),before=read('campaign-polished'),mixed=read('campaign-sent'),again=read('campaign-again')
const assets=read('assets'),hints=read('hints'),poses=read('compare'),replay=read('replay'),input=read('input-6'),folio=read('folio')
for(const data of [first,clean]){
 assert.deepEqual(data.errors,[])
 assert.equal(data.days.length,8)
 assert.equal(data.days[7].trust,28)
 assert.equal(data.days[7].jobs,8)
 assert.equal(data.days[7].safe,6)
 assert.equal(new Set(data.log.map(r=>r[1])).size,28)
 assert.deepEqual(data.days.map(r=>r.photos),[7,3,3,4,4,4,5,5])
}
assert.equal(again.log.length,5)
assert.deepEqual(again.errors,[])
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
const path='The-Distant-Rail-V6.0.html'
const bundle=fs.readFileSync(path)
assert(!bundle.includes('window.observe=')&&!bundle.includes('window.testHints='))
const hash=createHash('sha256').update(bundle).digest('hex')
const phaseNames={all:'整段',travel:'移动',baseline:'拍底图','move+zoom':'移动并变焦','move+phone':'移动并读手机',mirror:'镜面',aim:'转动取景',zoom:'放大',shutter:'拍摄',chat:'手机聊天',work:'工作消息',recap:'换天',memory:'回廊',album:'相册'}
function timing(data){
 return ['| 阶段 | 帧数 | 平均 FPS | P95 毫秒 | P99 毫秒 | 最长毫秒 | 超过 50 毫秒 |','|---|---:|---:|---:|---:|---:|---:|',...Object.entries(data.summary).map(([k,x])=>[phaseNames[k]||k,x.n,x.fps,x.p95,x.p99,x.max,x.over50].join(' | '))].join('\n')
}
const report=`# 遥望之轨 V6.0 实测记录

[离线版](The-Distant-Rail-V6.0.html)　[操作说明](README.md)　[素材说明](ASSETS.md)

本地桌面 Chrome，Playwright 自动操作。通关测试使用额外的只读观察器获取轨道位置、目标方向和日程，用键鼠移动、变焦、拍照、回消息和选择回忆，未启用开发者辅助。它能检验操作和流程，不能代表初次游玩的找物耗时或玩家对故事的理解。单项测试可直接设置事件、时间和机位。发行文件不含测试入口。

## 两轮随机八天，含剧透

第一轮留图，随后校对了照片描述、复用开场照片节点并补充带路后的操作提示。第二轮单独运行，不截屏。完成两轮后只增加了载入时的已发送照片预渲染，随后另做两次相同五事件复测。两轮均走完六段回忆，达成「十秒钟」。每轮完成八次工作交付，安全余量 6/6。重载与开新局后图鉴的 28 项均保留。

| 天 | 第一轮事件编号 | 第二轮事件编号 | 第二轮误拍 | 第二轮家中经过秒数 |
|---|---|---|---:|---:|
${clean.days.map((d,i)=>'| '+d.day+' | '+(first.days[i].ids.join('、')||'七张底图')+' | '+(d.ids.join('、')||'七张底图')+' | '+d.tries+' | '+d.elapsed.toFixed(1)+' |').join('\n')}

[第一轮记录](qa/results/campaign.json)　[第二轮记录](qa/results/campaign-clean.json)　[首轮图集](qa/results/journey.jpg)　[结局截图](previews/final/ending.jpg)

## 提示、工作与镜头

- [提示测试](qa/results/hints.json)覆盖 8 天各两个开场分支，自动提示开关、误拍触发、相册停时、姐姐聊天期间的工作时限、延期、照片草稿、提示重置及 56 个带路机位的命中。第 24 项测试累计搜索 ${hints.a.search.toFixed(1)} 秒提示房间，${hints.c.search.toFixed(1)} 秒提示具体位置，按 H 后到达换鞋凳。暂停计时及消息缓冲会拉长实际等待时间。
- [第一层](previews/hint.jpg)　[第二层](previews/hint2.jpg)　[主动带路](previews/guide24.jpg)
- [七组收起手机](qa/results/input-6.json)覆盖按钮、P、Esc、背景点击及指针重锁后的位移。检查收起前后与回中输入后的俯仰角、水平角相同，稍后可正常转动。
- 轨道验证覆盖 45 个停靠点、873781 个模拟帧，另测 334 次分岔转向，含 68 次稍晚转向和 30 次直角弯。[52 段轨道检查](qa/results/clearance.json)没有检测到相机与范围内物件相交。[110 个视角对照](qa/results/compare.json)比较正常渲染与全场景参考图，未检测到超阈值像素差异。
- [单项回放](qa/results/replay.json)验证 56 项的普通拍摄、近拍、草稿找回和发送。另用脚本走通 A、B、C 三种结局，测试工作延期、更正、催办、超时、续玩、末张照片和存档隔离。[图鉴测试](qa/results/folio.json)含 5000 组连续两轮抽取和 560 次只缺一项的抽取，第二轮平均新增 ${folio.newInSecond.mean.toFixed(2)} 项。
- 用 F2 逐项切换 56 个目标并返回。发布文件实测相册照片宽 1440 像素，切换画质和暂停恢复后的会话正常。

## 性能

下表统计 1440 × 900 的 requestAnimationFrame 间隔，排除载入。第二轮完整通关包含消息、画面切换和日结存档。

${timing(clean)}

[第八天初测](qa/results/campaign-polished.json)固定浴缸、工服、汤锅、钥匙和定时器，经过两面镜子，混合移动、转向、变焦、拍摄和手机操作。第一次发送照片后，聊天阶段最长帧 ${before.summary.chat.max} 毫秒。浏览器追踪显示 GPU 栅格化耗时接近 100 毫秒。载入时新增一次模拟已发送照片的绘制，不保存照片或推进进度。

[改后第一次](qa/results/campaign-sent.json)在相同流程下共 ${mixed.summary.all.n} 帧，最长 ${mixed.summary.all.max} 毫秒，超过 50 毫秒的帧数为 ${mixed.summary.all.over50}。[改后第二次](qa/results/campaign-again.json)共 ${again.summary.all.n} 帧，最长 ${again.summary.all.max} 毫秒，超过 50 毫秒的帧数为 ${again.summary.all.over50}。下表为改后第一次。

${timing(mixed)}

首轮同时保存大量截图，部分时段有其他图形检查，最长帧 ${first.summary.all.max} 毫秒，共 ${first.summary.all.over50} 帧超过 50 毫秒，保留原始记录。不同设备的帧率及载入时间会变化。以上检测不能保证所有路径都无卡顿或穿模。

## 画面核对

[房间和细节](qa/results/rooms.jpg)　[56 项缩略总览](qa/results/changes.jpg)　[素材清单](qa/results/assets.json)　[纹理索引](qa/results/materials.jpg)

解码 ${assets.counts.source} 张独立源图、${assets.counts.embedded} 张模型内嵌源图和 ${assets.counts.release} 张发行贴图。检查 ${assets.meshes.length} 份源模型及发行模型的缓冲区、贴图引用、三角形索引。三份单色贴图为同一本书页的粗糙度数据。窗外使用两张生成的场景图，存在视角偏移和时段调光。极端放大仍受图片分辨率限制。

${['客厅','厨房','走廊','卧室','浴室','书房','缝纫间'].map((n,i)=>'['+n+'近景](previews/room'+i+'.html)').join('　')}

发行文件 SHA-256

${hash}
`
fs.writeFileSync('QA.md',report)
console.log('QA report complete',hash)