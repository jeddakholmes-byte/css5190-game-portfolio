import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {events} from '../src/data.ts'
const read=k=>JSON.parse(fs.readFileSync('qa/results/'+k+'.json','utf8'))
const first=read('campaign-pictures'),second=read('campaign'),assets=read('assets'),folio=read('folio'),replay=read('replay'),poses=read('compare')
const optimized=read('campaign-optimized')
assert.equal(optimized.log.length,5)
assert.deepEqual(optimized.errors,[])
const polished=read('campaign-polished')
assert.equal(polished.log.length,5)
assert.deepEqual(polished.errors,[])
const profile=polished.summary
const tests=['5.0-timing','5.0-mixed','5.0-repeat','5.0-clean'].map(read)
const stress=read('campaign-stress'),warm=read('campaign-warm')
assert.equal(warm.log.length,5)
assert.deepEqual(warm.errors,[])
assert.equal(stress.log.length,5)
assert.deepEqual(stress.errors,[])
const rows=tests.map((q,i)=>{
 const [n,fps,p95,p99,max,,slow]=q.summary.total
 return '| '+['七房、镜前转动与缩放','沿轨转向并变焦','沿轨转向并变焦，复测','将显卡查询移至测量后'][i]+' | '+[n,fps,p95,p99,max,slow].join(' | ')+' |'
}).join('\n')
const html='The-Distant-Rail-V5.0.html'
const hash=createHash('sha256').update(fs.readFileSync(html)).digest('hex')
for(const run of [first,second]){
 assert.equal(run.days.length,8)
 assert.equal(run.log.length,28)
 assert.equal(run.days.at(-1).safe,6)
 assert.equal(run.days.at(-1).jobs,8)
 assert.deepEqual(run.errors,[])
}
assert.equal(poses.length,110)
assert(!poses.some(r=>r[1]))
assert.deepEqual(replay.errors,[])
assert.equal(replay.tested,56)
assert.deepEqual(replay.clearance.collisions,[])
assert.equal(replay.endings.length,3)
const lines=second.days.map(d=>'| '+[d.day,d.photos,d.tries,d.ids.map(id=>String(id).padStart(2,'0')+' '+events[id-1].zh).join('、')||'七间房留底',d.jobs,d.safe].join(' | ')+' |').join('\n')
const log=`# 遥望之轨 V5.0 实测记录

下文有剧透。直接游玩请[打开离线版](${html})。

## 两轮随机八天

[第一轮事件记录](qa/results/campaign-pictures.json)与[第二轮逐帧数据](qa/results/campaign.json)来自桌面 Chrome 自动游玩。两轮分别从空白浏览器环境开局，每轮拍七间房留底，拍中并发送 28 处变化，完成八次工作任务，走完六次回忆选择，到达结局 C。两轮合计遇到 ${new Set([...first.log,...second.log].map(r=>r[1])).size} 种不同变化。其余项目由单项测试覆盖。

自动游玩使用与发布文件相同的源码入口，另加只读观察接口读取目标位置、相机角度与日程，借此指导键鼠操作。没有跳天、停表、保护或直接写入剧情状态。脚本知道异常的位置和正确答案，不能据此判断初次游玩的难度。首轮刷新页面后帧计数被清空，因此只取事件记录。第二轮已先保存帧数据。第二轮期间还运行了其他图形测试，性能数据以单独测试为准。

| 天 | 照片 | 误拍 | 当天内容 | 工作累计通过 | 安全 |
|---|---|---|---|---|---|
${lines}

[第二轮截图总览](qa/results/journey.jpg)　[照片草稿](previews/final/draft2.jpg)　[第八天日结](previews/final/recap8.jpg)　[结局](previews/final/ending.jpg)　[通关后图鉴](previews/final/collected.jpg)

## 镜头和轨道

- [旧版对照](qa/results/input-4.json)与[新版测试](qa/results/input-5.json)均实际打开手机和切换聊天，再用关闭按钮、P、Esc、画面空白处收起。重新锁定时补充模拟鼠标回中位移。七轮对比收起前后及等待 380 毫秒后的水平角与俯仰角，新版均保持相等。再输入小幅移动，镜头正常响应。
- 45 个节点、52 段轨道，检查 873781 帧自动寻路与中途改道，另测 22 次横移、松手及手动转向。334 组定向转弯包含 68 次错过路口后回接和 30 次按住通过直角。另有浏览器实按 S 和 D 转弯。
- [几何检测](qa/results/clearance.json)覆盖正常布置及八组变化。轨道两侧各留 0.37 米检测空间，高度 2.28 至 3.32 米，无三角面进入。另测 ${read('supports').length*5} 条[支撑射线](qa/results/supports.json)。这些检查不能排除所有物件互相穿插。
- [镜前、门洞及走廊对照](qa/results/compare.json)共 110 个机位，逐像素比较启用房间裁剪与全部绘制。RGB 通道差值大于 8 的像素为零。

## 单项、剧情及图鉴

[脚本回归](qa/results/replay.json)检查 56 项标准和近景拍摄、姐姐对话、切回草稿与发送，分别验证 A、B、C 三个结局。覆盖推迟、返工、次日追责、催办、逾期、重复回复锁定、最后一张草稿、读档和辅助模式隔离。单项测试会指定事件和机位，和随机八天分开记录。

[图鉴测试](qa/results/folio.json)包含重复发现、刷新、重新开局、存储不足、存储禁用及 560 次只差一项的情形。模拟 5000 对日程，在首轮全部拍到的前提下，第二轮平均安排 ${folio.newInSecond.mean.toFixed(2)} 项新变化，范围 ${folio.newInSecond.min}–${folio.newInSecond.max}。另以浏览器逐项拍摄验证[全图鉴](previews/complete.jpg)。开发者预览轮换 56 项，图鉴计数仍为零。

## 画面与素材

[七房及镜前截图](qa/results/rooms.jpg)　[全部变化近景](qa/results/changes.jpg)　[界面和浴室](previews/bath.jpg)

${['客厅','厨房','走廊','卧室','浴室','书房','缝纫间'].map((r,i)=>'['+r+'](previews/room'+i+'.html)').join('　')}

[素材检查](qa/results/assets.json)和[贴图总览](qa/results/materials.jpg)覆盖 ${assets.counts.source} 个独立源图、${assets.counts.embedded} 个模型内嵌源图、${assets.counts.release} 个成品图像条目，含标题图。逐项验证解码和尺寸，检查 20 个源模型与 16 个成品模型的索引、缓冲区和纹理引用。三处单色记录均对应同一书页的粗糙度通道。模型仍是实时三维场景，极近距离下可以看出几何和纹理精度限制。

第一轮完成后细调了阴影、鞋面、浴室溢水、湿脚印、日结文字对比度、结局取景与图鉴回复。第二轮运行期间又收窄了坐便器后部支撑件，随后用更新的几何重新跑了单项和三结局回归。

## 单独测帧

下表是调整启动预热之前的高分屏测试。同一组互动的调整前后结果在表后。

Chrome 159，RTX 3050 Ti Laptop，窗口 1440 × 900，设备像素比 2，高清画布 2629 × 1643。统计浏览器动画帧间隔，单位为毫秒。平均帧率不能代表最慢一帧。

| 场景 | 帧数 | 平均 FPS | P95 | P99 | 最慢 | 超过 50 ms |
|---|---|---|---|---|---|---|
${rows}

[七房路线](qa/results/5.0-timing.json)　[混合操作](qa/results/5.0-mixed.json)　[混合复测](qa/results/5.0-repeat.json)

[独立互动测试](qa/results/campaign-stress.json)在 1440 × 900 窗口预置第八天和五项变化，关闭截图及其他图形测试。经过两处镜子，边走边转动镜头、放大、拍照、发给妈妈、打开姐姐及工作消息。五项全部发出，平均 ${stress.summary.all.fps} FPS，P95 为 ${stress.summary.all.p95} 毫秒，最长 ${stress.summary.all.max} 毫秒，超过 50 毫秒共 ${stress.summary.all.over50} 帧。其中最长间隔在开局第一秒内，属于移动和手机交互阶段。镜前与拍照阶段最长分别为 ${stress.summary.mirror.max} 和 ${stress.summary.shutter.max} 毫秒。另在标题页停留六秒后[重测同一段](qa/results/campaign-warm.json)，平均 ${warm.summary.all.fps} FPS，最长 ${warm.summary.all.max} 毫秒，超过 50 毫秒共 ${warm.summary.all.over50} 帧，移动中使用手机阶段最长 ${warm.summary['move+phone'].max} 毫秒。关闭入场动画后仍可复现。Chrome 跟踪在首次开启手机时记录到一次约 195 毫秒的图形栅格化提交，单纯在隐藏状态计算布局没有消除长帧。

### 发布版互动复测

在加载画面后实际绘制聊天、回复与日结控件，并在场景预热时启用七个房间的代表性变化。[第一次优化](qa/results/campaign-optimized.json)后，移动中用手机的最长间隔为 ${optimized.summary['move+phone'].max} 毫秒，对话仍有 ${optimized.summary.chat.max} 毫秒的长帧。进一步预热照片草稿、工作会话与提示条。[发布前重新测试](qa/results/campaign-polished.json)仍在第八天预置相同的五项变化，独立运行，不截图。共 ${profile.all.n} 帧，平均 ${profile.all.fps} FPS，P95 为 ${profile.all.p95} 毫秒，最长 ${profile.all.max} 毫秒，超过 50 毫秒 ${profile.all.over50} 帧。

| 阶段 | 调整前最长帧 | 调整后最长帧 | 调整后超过 50 毫秒 |
|---|---|---|---|
${['move+zoom','move+phone','mirror','shutter','chat','recap'].map((k,i)=>'| '+[['移动与变焦','移动中用手机','镜前','快门','对话','日结'][i],stress.summary[k].max,profile[k].max,profile[k].over50].join(' | ')+' |').join('\n')}

时间单位为毫秒。以上阶段包括自动化控制和浏览器绘制耗时。

第二轮整局同时有录图和其他图形测试，${second.summary.all.n} 帧中 ${second.summary.all.over50} 帧超过 50 毫秒，最大间隔 ${second.summary.all.max} 毫秒。

首次混合测试中较长的三帧位于首次进入浴室与经过走廊。复测也在首帧出现尖峰，之后又把读取显卡型号的调用从第一帧之前移到整段测量之后，保留[第三次原始数据](qa/results/5.0-clean.json)。计时不包含启动加载。以上结果只代表这台机器，不能保证所有设备上零卡顿。较慢设备可从暂停菜单选择流畅画质。

发布 HTML 的 SHA-256 为 ${hash}。
`
fs.writeFileSync('QA.md',log)
