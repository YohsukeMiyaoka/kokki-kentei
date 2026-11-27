// svg-country-flags（2021年で更新が止まっている）に入っていない、新しい国旗を作る。
// flag-icons（MIT）の絵はどれも4:3なので、背景が無地の国旗だけ、本物の縦横比の画面のまん中に置き直す。
// 使い方: node scripts/make-flag-overrides.mjs
import fs from 'node:fs';

const SRC = 'node_modules/flag-icons/flags/4x3';
const OUT = 'src/assets/flags';

// 4:3（640x480）の絵を、左右に背景色をのばして width x 480 にする
function widen(id, width, background) {
  const svg = fs.readFileSync(`${SRC}/${id}.svg`, 'utf8');
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const dx = (width - 640) / 2;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 480">`,
    `<!-- flag-icons (MIT, https://github.com/lipis/flag-icons) の ${id}.svg を縦横比を直して配置 -->`,
    `<rect width="${width}" height="480" fill="${background}"/>`,
    `<g transform="translate(${dx} 0)">${inner}</g>`,
    '</svg>',
    '',
  ].join('\n');
}

fs.mkdirSync(OUT, { recursive: true });
// シリア：2025年からの国旗（緑・白・黒に赤い星3つ）。縦横比 2:3。白い帯のまわりも無地なので左右をのばせる
// （上下の帯は横いっぱいの帯なので、左右にのばすと帯もそのまま続く）
const sy = widen('sy', 720, '#000')
  .replace('<path d="M0 0h640v480H0Z"/>', '<path d="M-40 0h720v480H-40Z"/>')
  .replace('<path fill="#fff" d="M0 0h640v320H0Z"/>', '<path fill="#fff" d="M-40 0h720v320H-40Z"/>')
  .replace('<path fill="#007a3d" d="M0 0h640v160H0Z"/>', '<path fill="#007a3d" d="M-40 0h720v160H-40Z"/>');
fs.writeFileSync(`${OUT}/sy.svg`, sy);
// キルギス：2023年からの国旗（赤地に黄色い太陽）。縦横比 3:5
fs.writeFileSync(`${OUT}/kg.svg`, widen('kg', 800, 'red'));

// ここから下は Wikimedia Commons（パブリックドメイン）の今の国旗をそのまま使う（viewBox を付けて縦横比を読めるようにする）
const commons = (file, svg) => [svg[0], `<!-- Wikimedia Commons: ${file}（パブリックドメイン） -->`, ...svg.slice(1), ''].join('\n');
// 南スーダン：2023年8月に政府が「水色の三角形・まっすぐな星」を正しい国旗と決めた。縦横比 1:2
fs.writeFileSync(`${OUT}/ss.svg`, commons('File:Flag_of_South_Sudan.svg', [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1140 570">',
  '<path fill="#fff" d="M0 0H1140V570H0Z"/>',
  '<path d="M0 0H1140v170H0Z"/>',
  '<path fill="#E22028" d="M0 200H1140v170H0Z"/>',
  '<path fill="#00914C" d="M0 400H1140v170H0Z"/>',
  '<path fill="#00B6F2" d="M0 0 493.6344802 285 0 570Z"/>',
  '<path fill="#FFE51A" d="M164.5448267 190 220.3844257 361.8566145 74.1944577 255.6433855H254.8951958L108.7052278 361.8566145Z"/>',
  '</svg>',
]));
// ホンジュラス：2022〜2026年は水色だったが、2026年1月27日に濃い青にもどった。縦横比 1:2
fs.writeFileSync(`${OUT}/hn.svg`, commons('File:Flag_of_Honduras_(1949–2022,_2026–present).svg', [
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 72 36" fill="#0d3b99">',
  '<path fill="#fff" d="m0 0h72v36H0z"/>',
  '<path d="m0 0h72v12H0zm0 24h72v12H0z"/>',
  '<g id="g"><path id="s" d="m26 13 1.1756 3.618-3.0777-2.236h3.8042l-3.0777 2.236z"/><use xlink:href="#s" y="6"/></g>',
  '<use xlink:href="#s" x="10" y="3"/>',
  '<use xlink:href="#g" x="20"/>',
  '</svg>',
]));
// 北朝鮮：2026年3月の憲法改正で縦横比が 1:2 から 1:1.65 に。白い帯が太くなり、白い丸が少し内側に寄った
fs.writeFileSync(`${OUT}/kp.svg`, commons('File:Flag_of_North_Korea_(Naenara_Oct_2026).svg', [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1188 720">',
  '<path d="M0 0h1188v720H0z" fill="#034da2"/>',
  '<path d="M0 120h1188v480H0z" fill="#fff"/>',
  '<path d="M0 154h1188v412H0z" fill="#ec1d25"/>',
  '<circle cx="475.2" cy="360" r="160" fill="#fff"/>',
  '<path d="m475.2 205-91.107 280.398 238.521-173.296H327.786l238.521 173.296z" fill="#ec1d25"/>',
  '</svg>',
]));
console.log('flag overrides written');
