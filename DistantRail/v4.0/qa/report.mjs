import fs from 'node:fs'
import assert from 'node:assert/strict'
const load=key=>JSON.parse(fs.readFileSync('qa/results/'+key+'.json'))
const tests=['campaign-pictures','before-warmup','campaign'].map(load)
const last=tests.at(-1),stages=last.summary
const views=load('compare'),replay=load('replay'),inventory=load('assets')
const counts=inventory.counts
const route=load('4.0-timing').summary
const mirror=Object.entries(route).filter(([k])=>/^(bath|bed)-(turn|zoom|pitch)$/.test(k))
const worst=Math.max(...mirror.map(([_,v])=>v[4]))
for(const t of tests){
 assert.equal(t.days.length,8)
 assert.equal(t.log.length,28)
 assert.equal(t.days.at(-1).jobs,8)
 assert.equal(t.days.at(-1).safe,6)
 assert.deepEqual(t.errors,[])
}
assert.equal(last.mirrors.length,9)
assert(!views.some(r=>r[1]!==0))
assert.equal(replay.tested,56)
assert.equal(replay.clearance.collisions.length,0)
const all=new Set(tests.flatMap(t=>t.log.map(r=>r[1])))
const segments={all:'全程',travel:'轨道出发与到站',baseline:'首日留底','move+zoom':'行驶中转向与滚轮','move+phone':'行驶中开关手机',mirror:'镜前转向与变焦',album:'相册对照',aim:'转动对准异常',zoom:'近看异常',shutter:'快门至显示草稿',chat:'切换会话与发送',work:'处理工作与等待回复',recap:'日结与换日',memory:'回廊与结局'}
let text=`# 遥望之轨 · V4.0 实测记录

以下内容包含谜底和结局。直接游玩请[打开离线游戏](The-Distant-Rail-V4.0.html)。

## 八天完整流程

在 Windows、Chrome 159、ANGLE D3D11、RTX 3050 Ti Laptop GPU 上，用 Playwright 在无头浏览器内发送键鼠输入。窗口 1440 × 900，设备像素比 1。三轮各自从新游戏开始，第一天按设计没有异常。第二至第八天沿用正常随机事件和计时。每轮拍了 7 张留底和 28 张异常照片，三个随机事件表合计覆盖 ${all.size} 个不同编号。工作均一次通过，回廊均选对，进入结局 C。

[流程脚本](qa/campaign.mjs)给测试构建附加只读观察函数，用来读取本局编号、机位和物体中心，辅助决定去哪个房间及鼠标移动多少。未改日程、游戏时钟、机位或判定。没有用 F2、跳天或自动完成。这验证了实际可移动、拍摄、传图和通关，无法代替完全未知答案时的真人难度测试。成品 HTML 不含观察函数。

| 天数 | 截图轮 | 计时轮 | 优化后复测 | 复测误拍 | 复测累计工作 |
|---|---|---|---|---|---|
`
for(let i=0;i<8;i++){
 text+='| [第 '+(i+1)+' 天](previews/run/recap'+(i+1)+'.jpg) | '+tests.map(t=>t.days[i].ids.join('、')||'7 张留底').join(' | ')+' | '+last.days[i].tries+' | '+last.days[i].jobs+'/8 |\n'
}
text+=`
每轮查看相册后放大异常，交替使用空格与鼠标拍照。当天第一次拍到变化后，先问姐姐、切换到工作、回到妈妈的对话、收起手机，再次打开并检查草稿编号。后两轮对行驶中尝试按快门也做了检查，避免误扣时间或凭空增加照片。复测记录了 9 次镜前机位与朝向。抽到 26 号时卧室的镜子会被布挡住。

## 帧间隔

[带截图的第一轮](qa/results/campaign-pictures.json)用于复核流程。[第二轮](qa/results/before-warmup.json)发现镜前最长间隔为 375.1 ms。[第三轮](qa/results/campaign.json)在调整镜前预加载和相册解码后进行，数据如下。后两轮计时期间游戏窗口不截图。回调间隔按操作标记归类，包含等待下一步输入的时间。浏览器回调频率不能等同于显示器实际呈现帧率。不同的随机日程、驱动缓存与后台负载也会影响结果。

| 阶段 | 帧数 | 平均帧率 | P95 毫秒 | P99 毫秒 | 最长毫秒 | 超过 50 毫秒 |
|---|---:|---:|---:|---:|---:|---:|
`
for(const [key,label] of Object.entries(segments)){
 const s=stages[key]
 text+='| '+[label,s.n,s.fps,s.p95,s.p99,s.max,s.over50].join(' | ')+' |\n'
}
text+=`
这些数据保留了长帧。第三轮结束后另将镜子里可见的轨道管口封闭，把轨道、连接件和吊杆分为五组批量绘制。该项单独用成品路线复测。加载阶段会提前准备反射、纹理和回廊材质，计时不含启动。

[成品七房路线](qa/results/4.0-timing.json)使用 1440 × 900 窗口、设备像素比 2，实际画布 2629 × 1643。含手动前后移动、两处镜前横扫、上下俯仰与滚轮放大缩小。全程平均 ${route.total[1]} 帧／秒，P99 为 ${route.total[3]} ms，最长 ${route.total[4]} ms。两面镜前横扫、俯仰与变焦六段中的最长间隔为 ${worst} ms。这条路线在第一天运行，单独检查正式 HTML 的画面开销。

开发期间同一高分屏设置下的混合移动测试见 [V3.9](qa/results/3.9-mixed.json) 和 [V4.0 中间版](qa/results/4.0-mixed.json)。旧版主画布 1800 × 1125，新版 2629 × 1643，平均帧率分别为 130.4 与 126.9，P99 均为 20.9 ms。画布像素数增加约 113%，不能据此认为所有设备上帧率都提高。

## 几何、剧情和素材

- [轨道包围范围](qa/results/clearance.json)覆盖 7 房、52 条直线段。每段向水平方向外扩 0.37 米，高度 2.28 至 3.32 米。先检查正常布置，再将每个房间的第 1 至 8 项依次启用，逐三角面检查是否进入机身范围。书房和缝纫间的横梁已让出中间的通道。此检查不涵盖所有物件之间的相互接触。
- [125 条支撑射线](qa/results/supports.json)覆盖插座、开关、花盆、花瓶的中心和四角。[110 个机位](qa/results/compare.json)在七个房间同时启用异常，分别使用门洞遮挡优化和强制完整绘制。480 × 300 下最大单通道差值为 ${Math.max(...views.map(r=>r[2]))}。另测 45 个停靠点、873781 个模拟轨道帧和 22 次横移。
- [独立回归](qa/results/replay.json)覆盖 56 项取景、草稿恢复、发送、三种结局及工作延迟、更正、跨天追责、超时、截止时草稿、续玩与开发者存档隔离。该组允许直接设置测试状态，和八天输入流程分开。
- [文件检查](qa/results/assets.json)逐张解码 ${counts.source} 张外部图片、20 个原始模型里的 ${counts.embedded} 个贴图条目，以及发布版的 ${counts.release} 个图片条目。以上存在重复来源。另核验缓冲区、纹理索引和三角形顶点索引。纯色的书页粗糙度图为常量参数。[发布版材质总览](qa/results/materials.jpg) · [素材来源](ASSETS.md)
- 成品镜面按 1536 × 960 绘制，电视和水面另用较小的反射画面。高清主画布最高 432 万像素。第一天照片最高 1440 × 960，受窗口比例限制。玻璃、流苏等辅助贴图保留旧通道。极近距离仍能看到部分纹理与网格的精度限制。

## 图片复核

[卧室镜筒](previews/rooms/lens4.jpg)　[浴室镜筒](previews/rooms/lens5.jpg)　[相册放大](previews/rooms/album.jpg)　[第一轮通关画面](previews/run/ending.jpg)

打开近景索引后，点击任一照片即可查看完整尺寸。近景图在独立预览场景拍摄，日期与实际随机事件日程无关。

| 房间 | 正常画面 | 异常近景索引 |
|---|---|---|
`
for(const [i,room] of ['客厅','厨房','走廊','卧室','浴室','书房','缝纫间'].entries()){
 text+='| '+room+' | [正常](previews/rooms/room'+(i+1)+'.jpg) | [第 '+(i*8+1)+' 至 '+(i*8+8)+' 项](previews/room'+i+'.html) |\n'
}
fs.writeFileSync('QA.md',text)
console.log(all.size,'unique events in 3 campaigns')
