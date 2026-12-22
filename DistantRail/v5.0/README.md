# 遥望之轨 · V5.0

[在线试玩](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/v5.0/)　·　[查看实测记录，含剧透](QA.md)　·　[素材授权与来源](ASSETS.md)

用桌面 Chrome 打开 HTML，浏览器需要支持 WebGL 2。游戏、照片和消息均在本机运行，无需联网。游戏不会调用真实摄像头或麦克风。V5.0 使用独立的本机存档，V4.0 目录及存档不受影响。建议把 HTML 放到固定位置后再开始玩。

## 第一天从七张照片开始

第一天不限时。选一个房间，等画面停稳，按空格拍照。勾号表示照片已经存入相册。按 Q 看相册，点缩略图放大。七张拍齐后，处理完周经理的工作消息，按回车看当天小结。

第二天起，每天有 3 到 5 处变化。对照第一天的照片寻找挪动或多出来的物件。钟表、日历和原有纸条的文字每天都会变，新出现的纸条可能是线索。将变化放在取景框中央，拍照后选一句话发给妈妈。也可以留着草稿，先问姐姐或处理工作。

| 操作 | 用途 |
|---|---|
| 1–7、WASD | 去指定房间，或沿轨道手动移动 |
| 4 或 5 到站后再按一次 | 前往卧室或浴室的镜前机位 |
| 鼠标、方向键、滚轮 | 转动镜头、变焦 |
| 左键或空格 | 拍照。行驶中会提醒等镜头停稳 |
| P、Q、G | 手机、相册、户型图 |
| L、C | 切换房灯、窗帘 |
| Tab、Esc | 切换鼠标控制、关闭面板或暂停 |
| F2 | 开发者辅助，可逐项预览 56 种变化。启用后本局不会覆盖正式进度 |

手机和相册打开时继续计时。失去窗口焦点会暂停，恢复后可接着看原对话。漏掉一处变化扣一格安全，误拍扣三秒。倒计时归零时已有的照片可以发出或放弃。

## 手动走轨

按住前进通过只有一条出口的直角弯。岔口处按住新的方向键即可提前选路，两个方向一起按时优先使用后按的方向。刚越过路口时，可以直接打方向回接。松开全部方向键立即停下。左下角的小图跟着镜头转，三角尖始终表示视线前方。按 1–7 仍可自动寻路。

打开手机或相册时，正在进行的自动走轨会继续，镜头朝向保持不变。收起界面后短暂过滤指针回中位移。如果浏览器没有交还镜头控制权，点画面或按 Tab 接管。

## 异常图鉴

标题页打开「异常图鉴」。七行分别对应七个房间，每行八格。点击格子或使用方向键查看提示。「下一个未收录」会跳过已经发现的变化。

第一天只为房间留底。从第二天开始，拍中异常并发给妈妈才计入图鉴。草稿、重拍、重复发送过的异常和开发者辅助不会增加计数。首次收录保留拍摄缩略图、游戏日和妈妈对应的回复。收录 1、14、28、56 项会点亮成就。每个房间集齐八项后会打勾。

每轮随机出现 28 项，每间四项。重开时会优先选择没收录的项目，并避免同件物品出现在同一天的不同房间。续玩会沿用原来的安排。集齐所需轮数取决于拍摄和随机组合。

图鉴与日结存档分开保存在当前浏览器。没有 Steam 账号同步或云端备份。换浏览器、改变本地文件路径或清空网站数据可能看不到原有进度。空间不足会优先保留发现记录和日结，部分缩略图可能无法保留。禁用存储时只能在当前窗口内保留进度。

## 清晰度与性能

默认高清画质按显示器像素比渲染，最高约 432 万像素。高分屏或显存紧张时，可以按 Esc 在暂停菜单切换流畅画质。镜面采用独立反射画面。照片最长宽度为 1440 像素，高度至多 960 像素，受当前游戏画布限制。照片不会放大到超过实际取景分辨率。

新版家具使用原始 UV 对应的 1K 或 2K 颜色及法线贴图。木材、石材、墙面和织物使用独立法线，部分表面增加粗糙度贴图。家庭照片和室外全景保留现有素材的原始细节。极近变焦仍会受到原图像素及几何精度限制。

## 重建

使用 Node 24 和已安装的 Chrome。在此目录运行以下命令。

```powershell
npm ci
npm run build
node check.mjs
node verify.mjs
node qa/assets.mjs
node qa/input.mjs
node qa/turns.mjs
node qa/folio.mjs
node qa/title.mjs
node qa/campaign.mjs --final
node qa/campaign.mjs --stress
node qa/campaign.mjs --stress --warm
node qa/campaign.mjs --stress --optimized
node qa/campaign.mjs --stress --polished
node qa/replay.mjs
node qa/views.mjs
node qa/developer.mjs
node qa/motion.mjs 5.0 qa/results timing
node qa/motion.mjs 5.0 qa/results mixed
node qa/motion.mjs 5.0 qa/results repeat
node qa/motion.mjs 5.0 qa/results clean
node qa/sheets.mjs
node qa/report.mjs
```

`node qa/campaign.mjs --final` 会另存通关截图。计时请单独运行，避免同时录屏或运行其他图形测试。每局随机抽取事件，结果会有差异。运行 `node qa/replay.mjs --build-only` 可得到含测试接口的临时目录。把其中的 test.html 路径作为 qa/close.mjs 与 qa/diff.mjs 的第一个参数，第二个参数分别填 previews/events 和 qa/results/compare.json。最后执行 `node qa/gallery.mjs` 可以重做近景图册。发布版 HTML 不含上述测试接口。
