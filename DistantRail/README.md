# 遥望之轨 · The Distant Rail

[在线试玩 8.3](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/) · [玩法与更新](v8.3/README.md) · [测试记录](v8.3/QA.md) · [素材来源](v8.3/ASSETS.md)

陈远，四十二岁，家电维修站排班员。妈妈确诊阿尔茨海默病后想留在自己家。她和孩子们商量安装了一台沿着天花板移动的相机。每天当手机收到巡看提醒，陈远需要对照房间、问问妈妈，必要时请姐姐到场。与此同时，维修站还有人等他排班。

8.3 从「第一次开相机」讲起。姐姐上周为了给妈妈找钥匙，请了两次假。这回陈远答应，周一晚上他来陪妈。可眼下还有一张单子没交接。

第一天给七间屋各拍一张。第二天起，按 Q 对照底图。P 打开手机，能查工单、回电话，也能帮姐姐拍照。新版重新布置了缝纫间，改了厨卫、家具和洗衣机动画。[查看房间近景](v8.3/QA.md#房间近景)

使用支持 WebGL 2 的桌面浏览器。首次加载约 90 MB。存档与图鉴保存在当前浏览器。

[历史版本下载](https://github.com/jeddakholmes-byte/css5190-game-portfolio/releases) · [早期工程归档](https://github.com/jeddakholmes-byte/css5190-game-portfolio/tree/distant-rail-archive-v7/DistantRail)

[下载 V1 至 V3.9 的原始工程和离线游戏](https://github.com/jeddakholmes-byte/css5190-game-portfolio/releases/tag/distant-rail-local-v3.9)（可按版下载）。

## 在本地更新游戏

V8.3 沿用 V8.0 的章节存档格式。进入 `DistantRail/v8.3`，首次开发时用 Node 24 执行 `npm ci`。修改 `src/` 后运行 `npm run web`，会校验事件、轨道，生成可双击的 `The-Distant-Rail-V8.3.html` 和 Pages 网页文件，并同步作品集封面、首页版本与素材链接。网页资源按内容复用，稀疏检出时不必保留整份 media。发布前执行 `node qa/first-day.mjs` 检查来电、派单和相册，再用 `node qa/journey.mjs` 跑完八天。只有经过核对的改动才需要提交到 main，离线 HTML 和 node_modules 留在本地。

## 还原离线版

完整检出网页资源后，在仓库根目录运行 `python DistantRail/restore.py v8.3`。脚本按 SHA-256 验证后，在当前目录写入单文件 HTML，不覆盖同名文件。
