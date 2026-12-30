# No One Knows · Echoes of Fog Harbor

**[Play in English](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=en)** · **[简体中文试玩](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=zh-Hans)** · [Offline game and trailers](https://github.com/aa1098823896-code/echoes-of-fog-harbor/releases/latest)

[![A red payphone at sunset in Fog Harbor](docs/cover.png)](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=en)

Your mother disappeared seven years ago. Tonight a disconnected line rings. It's her voice. She wants you to find the person with a blue ticket.

You're Xiaoman, a switchboard operator. The old network shuts down in 48 days. Look through the feeds, match evidence and dial the people you find. Decide who hears each recording. Every closed case earns money. Rent is due tonight. Sometimes the choice that pays best leaves a window dark.

**48 cases · 12 districts · 12 recordings**. Start with the blue ticket under the window. Compare its holes with the ticket punch at the ferry office. When the red **Closed** stamp lands, you can compare the room before and after your decision. Close three cases in a district to recover one of your mother's recordings.

| A call on a dead line | A shift at the switchboard |
|---|---|
| ![The blue ticket under the window](docs/call.png) | ![A waterfront exchange at the start of a shift](docs/desk.png) |

### Play

[简体中文](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=zh-Hans) · [English](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=en) · [日本語](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=ja) · [한국어](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=ko) · [Français](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=fr) · [Español](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=es) · [Português do Brasil](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=pt-BR) · [Deutsch](https://echoes-of-fog-harbor.aa1098823896.chatgpt.site/?lang=de)

- Use a desktop browser in landscape. Mouse and touch input are supported. The 480 × 270 pixel layout has no separate portrait interface.
- Select **Pick up** on the title screen. The globe changes the language. Press **?** for help.
- Progress stays in this browser. Export a save before moving from the site to an offline copy, changing browsers or clearing site data.
- To play offline, download **FogHarbor.html** from [Releases](https://github.com/aa1098823896-code/echoes-of-fog-harbor/releases/latest) and open it in a modern browser. No server or account is required.

### Build from source

Use Python 3.9 or later in UTF-8 mode. The game build uses only the Python standard library.

```sh
python3 -X utf8 build.py
```

Open `dist/index.html` directly, or serve `dist/` locally with `python3 -m http.server 8000 --directory dist`. Run the build from a trusted local checkout. The web copy adds sharing metadata and notices to the offline game. All drawing, text, fonts and in-game audio are embedded.

| Directory | Contents |
|---|---|
| [源码/雾港回声](源码/雾港回声/) | Cases, characters, controls, renderer, sound and save system |
| [源码](源码/) | Shared apartment, terminal and ferry scene modules |
| [制作/回声/亲译](制作/回声/亲译/) | Original string index, translation files and puzzle hints |
| [工具](工具/) | Source assembly, layout checks and lossless text packing |
| [tests](tests/) | Optional browser tests using Node.js, Playwright and Chrome |

For the optional tests, install Playwright in an isolated Node.js environment and make it available to the test. Run `node tests/smoke.cjs http://127.0.0.1:8000/ --full` with the local server running. The test opens a fresh context for each language and branch, clicks through the first case, checks the payout and replays the receipt. The return route also enters day two.

### 无人知晓 · 雾港回声

母亲失踪七年后，一条停用的线路响了。你是接线员小满，得在旧网关闭前找回十二段留音。第一通电话里，妈妈只托你做一件事，找到拿蓝票的人。

点「拿起听筒」，先看窗下的蓝船票，再去渡口核对打孔机。查到号码、打通电话之后，录音交给谁，由你决定。红章落下就代表这一案办完了。点画面可以对照你的决定让房间发生了什么变化。

建议在电脑横屏游玩。进度保存在当前浏览器里，换浏览器或改玩离线版之前请先导出存档。下载单文件后双击即可游玩。要从源码构建，在仓库根目录执行上面的 Python 命令，打开 `dist/index.html` 即可。

遇到问题，欢迎在 [Issues（问题反馈）](https://github.com/aa1098823896-code/echoes-of-fog-harbor/issues) 留下所用语言、浏览器、案号和卡住的位置。请避免公开私人存档。

### License · 许可

[MIT](LICENSE) · [Credits, translation provenance, font licenses and media / 制作与授权范围](NOTICE.md)
