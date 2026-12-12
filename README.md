# 疗愈电台 · Healing Radio

一个纯静态的网页电台：200 个适合睡眠、冥想、自然声景、钢琴与专注的公开直播流，附中文介绍和标签。可安装到手机主屏。

在线使用：https://quanrenliaoyu.com/radio/

## 本地运行

没有构建步骤，也没有依赖。

```bash
git clone https://github.com/quanrenliaoyu/healing-radio.git
cd healing-radio && python3 -m http.server 8080
```

打开 http://127.0.0.1:8080/ ，点播放后才会连接外部直播源。部署时把整个目录放到任意 HTTPS 静态空间即可。

## 文件

| 文件 | 内容 |
|---|---|
| `index.html` | 界面、播放器和电台目录 |
| `ratings-data-*.js` | 各台的中文介绍与标签 |
| `ratings-ui-*.js`、`ratings-*.css` | 介绍的展示 |
| `sw.js`、`manifest.webmanifest` | 离线外壳与安装信息 |

## 关于直播源

本项目只收录链接，不转发、不存储任何音频。各直播流的内容与版权归相应电台所有，链接可能随时失效。如果你是某个电台的运营者、希望移除链接，请提交 issue。

## 许可

代码与介绍文字以 MIT 许可证发布。项目名称、图标，以及各电台的名称和节目内容不在授权范围内。
