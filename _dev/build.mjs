// 把 _dev/src.html + lib/ 打包成单个可双击运行的 HTML。
// 用法：node _dev/build.mjs
// 产物：项目根目录 / 票据A4合并打印.html
import fs from 'node:fs';
import path from 'node:path';

const DEV = path.resolve(import.meta.dirname);
const ROOT = path.resolve(DEV, '..');
const SRC = path.join(DEV, 'src.html');
const OUT = path.join(ROOT, '票据A4合并打印.html');

const b64 = f => fs.readFileSync(f).toString('base64');

// ── 1. 内嵌 pdf-lib / pdf.js ────────────────────────────────
let html = fs.readFileSync(SRC, 'utf8');

function inlineScript(tag, file, label) {
  const code = fs.readFileSync(path.join(DEV, file), 'utf8');
  if (!html.includes(tag)) throw new Error(`src.html 里找不到 ${label} 的 script 标签：${tag}`);
  if (/<\/?script|<!--/i.test(code)) throw new Error(`${file} 含 script/注释序列，不能直接内联`);
  // 必须用函数式替换：代码里的 $&、$1、$' 会被当成替换模式展开，直接毁掉脚本
  html = html.replace(tag, () => `<script>\n${code}\n</script>`);
  return code.length;
}
const lenLib = inlineScript('<script src="lib/pdf-lib.min.js"></script>', 'lib/pdf-lib.min.js', 'pdf-lib');
const lenPdf = inlineScript('<script src="lib/pdf.min.js"></script>', 'lib/pdf.min.js', 'pdf.js');

// ── 2. 收集 worker / CMap / 标准字体 ────────────────────────
const worker = fs.readFileSync(path.join(DEV, 'lib/pdf.worker.min.js'), 'utf8');
const cmaps = {};
const cmapDir = path.join(DEV, 'lib/cmaps');
for (const f of fs.readdirSync(cmapDir)) {
  if (f.endsWith('.bcmap')) cmaps[f.slice(0, -6)] = b64(path.join(cmapDir, f));
}
const fonts = {};
const fontDir = path.join(DEV, 'lib/standard_fonts');
for (const f of fs.readdirSync(fontDir)) {
  if (/\.(pfb|ttf)$/i.test(f)) fonts[f] = b64(path.join(fontDir, f));
}

const bundle = 'window.__PDF_BUNDLE__=' + JSON.stringify({ worker, cmaps, fonts })
  .replace(/<\/script/gi, '<\\/script');

// 插在 </head> 之前，必须早于主脚本执行
if (!html.includes('</head>')) throw new Error('src.html 缺少 </head>');
html = html.replace('</head>', () => `<script>${bundle}</script>\n</head>`);

// ── 3. 加一行来源注释，方便日后认出这是构建产物 ─────────────
html = html.replace('<!DOCTYPE html>',
  '<!DOCTYPE html>\n<!-- 构建产物：由 _dev/src.html + _dev/lib 打包而成，勿直接编辑；改源码后跑 node _dev/build.mjs -->');

fs.writeFileSync(OUT, html);

const mb = n => (n / 1048576).toFixed(2) + 'MB';
console.log('产物:', OUT);
console.log('体积:', mb(html.length), `（pdf-lib ${mb(lenLib)} / pdf.js ${mb(lenPdf)} / worker ${mb(worker.length)} / CMap ${Object.keys(cmaps).length} 个 / 标准字体 ${Object.keys(fonts).length} 个）`);
