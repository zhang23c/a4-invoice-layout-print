# 票据 A4 合并打印

一个纯前端的单文件工具：把报销票据（PDF / PNG / JPG / WEBP / BMP）批量排到 A4 纸上，一页上下两张，中间一条虚线裁切线，裁切线上印项目信息。打印后沿虚线裁开，直接贴报销单。

## 直接使用

双击根目录的 `票据A4合并打印.html` 即可。

- 不需要 Node、不需要本地服务、不需要联网。
- 所有脚本、PDF 引擎、168 个中文 CMap 和 14 个标准字体都已内嵌在这一个 HTML 里（约 4.45 MB）。
- 文件拷到任何位置、任何电脑都能跑。

用法：

1. 拖入或选择票据文件。PDF 的多页会自动拆成多张票，也可单独裁剪某一张。
2. 在「项目信息」里填名称，例如 `示例客户_10.26-10.30`。它同时作为输出 PDF 的文件名和每页裁切线上的标注。
3. 按需设置左侧留裁边、打印中间裁切线。
4. 点「生成 PDF」，下载后按 100% 实际大小打印。

票据内容只在浏览器本地处理，不上传服务器。

## 排版规则

- A4 纵向，固定上下两个槽位，每张票等比缩进自己那一半并居中。槽位不随票据尺寸变化。
- 严格每两张一页。总数是奇数时，最后一张仍在上一半，位置和比例与其它页一致。
- 中缝只画一条虚线裁切线；项目信息以浅灰细体印在裁切线上，白底压住虚线，两侧虚线继续。
- 标注用 canvas 600 DPI 画成透明 PNG 再贴进 PDF，因此不需要嵌入中文字体。

## 开发与构建

根目录的 HTML 是**构建产物，不要直接编辑**。源码在 `_dev/`。

```text
票据A4合并打印.html    单文件产物，双击即用
_dev/
  src.html             源码（引用 lib/ 的相对路径版本）
  build.mjs            构建脚本
  server.js            开发用本地静态服务
  lib/                 pdf.js、pdf-lib、CMap、标准字体
```

改完源码后：

```bash
node _dev/build.mjs
```

开发调试（可选）：

```bash
node _dev/server.js
# 打开 http://127.0.0.1:8765/src.html
```

构建脚本把 `lib/` 下的脚本和字体资源全部内联进 `src.html`，产出根目录的单文件。源码里用 `window.__PDF_BUNDLE__` 是否存在来区分「单文件版」与「开发版」两条资源加载分支，改动时两条都要保住。

## 参考项目与致谢

本工具的功能定义和交互取舍参考了以下项目，**代码、界面和文案均为独立编写，未复制其任何源文件**：

| 项目 | 参考内容 | 许可状态 |
|---|---|---|
| [yanboim/invoice-printing](https://github.com/yanboim/invoice-printing) — 发票 A4 排版打印 | 纯前端本地处理 PDF 与图片、A4 上下双张排版并保留裁切线的整体思路 | 原仓库未声明开源许可，权利归原作者 |
| [Tom-wc/fpzs](https://github.com/Tom-wc/fpzs) — 发票打印助手 | A4 双联版面、批量导入、按项目命名输出的交互思路 | All Rights Reserved，未采用任何代码或资源 |

第三方组件：

- [pdf.js](https://github.com/mozilla/pdf.js) 3.11.174 — Apache License 2.0，负责 PDF 渲染。
- [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17.1 — MIT License，负责生成和合成 PDF。
- pdf.js 附带的 CMap 数据与标准字体：Foxit / Liberation 许可文本见 `_dev/lib/standard_fonts/LICENSE_FOXIT` 和 `_dev/lib/standard_fonts/LICENSE_LIBERATION`。

## 许可

MIT License，见 [LICENSE](./LICENSE)。
