# 第三方组件与参考来源

本仓库包含的第三方运行库和字体数据，其权利归各自作者所有。这里列出来源与许可，便于核查。

## 打包进单文件 HTML 的组件

| 组件 | 版本 | 许可 | 来源 |
|---|---|---|---|
| pdf.js（pdf.min.js / pdf.worker.min.js） | 3.11.174 | Apache License 2.0 | https://github.com/mozilla/pdf.js |
| pdf-lib（pdf-lib.min.js） | 1.17.1 | MIT License | https://github.com/Hopding/pdf-lib |
| CMap 数据（168 个 .bcmap） | 随 pdf.js 3.11.174 | 见 pdf.js 仓库 | https://github.com/mozilla/pdf.js/tree/master/external/cmaps |
| 标准字体（Foxit .pfb 10 个） | 随 pdf.js 3.11.174 | 见 `LICENSE_FOXIT` | https://github.com/mozilla/pdf.js/tree/master/standard_fonts |
| 标准字体（Liberation .ttf 4 个） | 随 pdf.js 3.11.174 | 见 `LICENSE_LIBERATION` | https://github.com/mozilla/pdf.js/tree/master/standard_fonts |

许可全文随构建资源留在 `_dev/lib/standard_fonts/` 下。

## 参考项目（仅思路，不含其代码）

- **yanboim/invoice-printing** — https://github.com/yanboim/invoice-printing
  参考了「浏览器本地处理 PDF 与图片、A4 上下双张排版、保留裁切线」的功能思路。
  原仓库未声明开源许可，权利归原作者。本仓库没有复制其源码、界面或文案。

- **Tom-wc/fpzs** — https://github.com/Tom-wc/fpzs
  参考了「A4 双联版面、批量导入、按项目命名输出」的交互思路。
  该项目为 All Rights Reserved（见其 LICENSE），本仓库未采用其任何代码、设计或资源。

## 本仓库代码

除上述第三方组件外，本项目自身的源码与文档采用 MIT License，见根目录 `LICENSE`。
