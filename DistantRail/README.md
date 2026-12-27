# 遥望之轨 · The Distant Rail

[在线试玩 7.1.1](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/) · [玩法与更新](v7.1/README.md) · [八天实测记录](v7.1/QA.md) · [素材来源](v7.1/ASSETS.md)

陈远，四十二岁，家电维修站排班员。妈妈确诊阿尔茨海默病后想留在自己家。她和孩子们商量安装了一台沿着天花板移动的相机。每天当手机收到巡看提醒，陈远需要对照房间、问问妈妈，必要时请姐姐到场。与此同时，维修站还有人等他排班。

使用支持 WebGL 2 的桌面浏览器。首次加载约 90 MB。存档与图鉴保存在当前浏览器。

主分支保留 [7.1.1](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/)、[7.0](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/v7.0/) 和 [6.0](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/v6.0/)。[历史归档](https://github.com/jeddakholmes-byte/css5190-game-portfolio/tree/distant-rail-archive-v7/DistantRail) 可还原全部十三版。

[下载 V1 至 V3.9 的原始工程和离线游戏](https://github.com/jeddakholmes-byte/css5190-game-portfolio/releases/tag/distant-rail-local-v3.9)（可按版下载）。

## 在本地更新游戏

当前修订沿用 `v7.1` 目录和存档。进入 `DistantRail/v7.1`，首次开发时用 Node 24 执行 `npm ci`。修改 `src/` 后运行 `npm run web`，会校验事件、轨道，生成可双击的 `The-Distant-Rail-V7.1.html` 和 Pages 网页文件。网页资源按内容复用，稀疏检出时不必保留整份 media。只有经过核对的改动才需要提交到 main，离线 HTML 和 node_modules 留在本地。

## 还原离线版

完整检出网页资源后，在仓库根目录运行 `python DistantRail/restore.py v7.1`。脚本按 SHA-256 验证后，在当前目录写入单文件 HTML，不覆盖同名文件。还原旧版时把版本号换成对应目录名。