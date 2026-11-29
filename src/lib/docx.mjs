/**
 * 最小的 Word 檔（.docx）產生器：輸入幾種區塊（標題、段落、表格），輸出 Uint8Array。
 * 目前給影片需求單產生器用（src/lib/brief.mjs），之後的工具頁也可以共用。規劃見 docs/plans/2026-11-29-brief-builder.md §5-2。
 *
 * 不碰 DOM，瀏覽器與 Node 都能跑（build 時用它輸出空白需求單）。
 * .docx 是一個 zip，裡面放幾個 XML：這裡用字串組 XML，再用不壓縮（STORE）的 zip 打包，所以不需要任何套件。
 *
 * 注意：Word 對元素順序很挑剔（pPr、rPr、tblPr、tcPr、sectPr、styles、settings 的子元素都有固定順序），
 * 順序錯了 Word 會說檔案損毀，Pages 與 Google 文件卻照樣打得開。要改的話照 ECMA-376 的順序排。
 */

/**
 * @typedef {{ text: string, hint?: boolean }} Run 段落裡的一段字；hint 是灰色的填寫提示
 * @typedef {{ runs: Run[], shade?: boolean, span?: number, bold?: boolean }} Cell
 * @typedef {{ cells: Cell[], minHeight?: number }} Row minHeight 單位是 twip（1 cm ≈ 567）
 * @typedef {{ type: 'title', text: string }
 *   | { type: 'meta', text: string }
 *   | { type: 'heading', text: string }
 *   | { type: 'note', text: string }
 *   | { type: 'table', widths: number[], rows: Row[] }} Block
 * @typedef {{
 *   lang: 'zh-Hant' | 'ja',
 *   title: string,
 *   blocks: Block[],
 *   footer?: { text: string, url?: string },
 *   date?: Date,
 * }} DocxInput
 */

const NS_W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const NS_R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const NS_PR = 'http://schemas.openxmlformats.org/package/2006/relationships';
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const XML_HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';

/** A4 直式、上下左右 2 cm：內容寬 11906 − 2 × 1134 = 9638 twip */
export const CONTENT_WIDTH = 9638;

const FONTS = {
  'zh-Hant': { eastAsia: 'Microsoft JhengHei', lang: 'zh-TW' },
  ja: { eastAsia: 'Yu Gothic', lang: 'ja-JP' },
};

const COLOR_HINT = '8C8C8C';
const COLOR_RULE = 'A6A6A6';
const COLOR_SHADE = 'F2F2F2';

/* XML 1.0 不允許的控制字元一律拿掉 */
const esc = (s) =>
  String(s)
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** 一段字；換行符號轉成 <w:br/> */
function run({ text, hint }) {
  const rPr = hint ? `<w:rPr><w:color w:val="${COLOR_HINT}"/></w:rPr>` : '';
  const parts = String(text).split('\n');
  return `<w:r>${rPr}${parts.map((p, i) => `${i ? '<w:br/>' : ''}<w:t xml:space="preserve">${esc(p)}</w:t>`).join('')}</w:r>`;
}

/** pPr 的順序：pStyle → keepNext → … → spacing → … → jc */
function para(style, runs, { jc } = {}) {
  const pPr = `<w:pPr>${style ? `<w:pStyle w:val="${style}"/>` : ''}${jc ? `<w:jc w:val="${jc}"/>` : ''}</w:pPr>`;
  return `<w:p>${pPr}${runs.map(run).join('')}</w:p>`;
}

function cell(c, width) {
  /* tcPr 的順序：tcW → gridSpan → … → shd */
  const tcPr =
    `<w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>` +
    (c.span && c.span > 1 ? `<w:gridSpan w:val="${c.span}"/>` : '') +
    (c.shade ? `<w:shd w:val="clear" w:color="auto" w:fill="${COLOR_SHADE}"/>` : '') +
    '</w:tcPr>';
  return `<w:tc>${tcPr}${para(c.bold ? 'CellStrong' : 'Cell', c.runs.length ? c.runs : [{ text: '' }])}</w:tc>`;
}

function table({ widths, rows }) {
  const border = (side) => `<w:${side} w:val="single" w:sz="4" w:space="0" w:color="${COLOR_RULE}"/>`;
  /* tblPr 的順序：tblW → … → tblBorders → … → tblLayout → tblCellMar；tblBorders 的順序：top → left → bottom → right → insideH → insideV */
  const tblPr =
    '<w:tblPr><w:tblW w:w="5000" w:type="pct"/>' +
    `<w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(border).join('')}</w:tblBorders>` +
    '<w:tblLayout w:type="fixed"/>' +
    '<w:tblCellMar><w:top w:w="80" w:type="dxa"/><w:left w:w="120" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tblCellMar>' +
    '</w:tblPr>';
  const grid = `<w:tblGrid>${widths.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>`;
  const trs = rows
    .map((r) => {
      const trPr = `<w:trPr><w:cantSplit/>${r.minHeight ? `<w:trHeight w:val="${r.minHeight}" w:hRule="atLeast"/>` : ''}</w:trPr>`;
      let col = 0;
      const tcs = r.cells
        .map((c) => {
          const span = c.span ?? 1;
          const width = widths.slice(col, col + span).reduce((a, b) => a + b, 0);
          col += span;
          return cell(c, width);
        })
        .join('');
      return `<w:tr>${trPr}${tcs}</w:tr>`;
    })
    .join('');
  return `<w:tbl>${tblPr}${grid}${trs}</w:tbl>`;
}

function block(b) {
  switch (b.type) {
    case 'title':
      return para('Title', [{ text: b.text }]);
    case 'meta':
      return para('Note', [{ text: b.text }], { jc: 'right' });
    case 'heading':
      return para('Heading1', [{ text: b.text }]);
    case 'note':
      return para('Note', [{ text: b.text }]);
    case 'table':
      return table(b);
    default:
      return '';
  }
}

function documentXml(blocks) {
  /* 表格後面一定要接段落，body 也要以段落結尾，Word 才不會報錯 */
  const body = blocks.map(block).join('') + '<w:p/>';
  /* sectPr 的順序：footerReference → pgSz → pgMar → cols → docGrid */
  const sectPr =
    '<w:sectPr><w:footerReference w:type="default" r:id="rId3"/>' +
    '<w:pgSz w:w="11906" w:h="16838"/>' +
    '<w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/>' +
    '<w:cols w:space="425"/><w:docGrid w:linePitch="360"/></w:sectPr>';
  return `${XML_HEAD}<w:document xmlns:w="${NS_W}" xmlns:r="${NS_R}"><w:body>${body}${sectPr}</w:body></w:document>`;
}

function stylesXml(lang) {
  const f = FONTS[lang] ?? FONTS['zh-Hant'];
  /* style 子元素的順序：name → basedOn → next → qFormat → pPr → rPr；rPr：rFonts → b → bCs → color → sz → szCs → u → lang */
  const size = (half) => `<w:sz w:val="${half}"/><w:szCs w:val="${half}"/>`;
  return (
    `${XML_HEAD}<w:styles xmlns:w="${NS_W}">` +
    '<w:docDefaults>' +
    `<w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="${f.eastAsia}" w:cs="Arial"/>${size(22)}<w:lang w:val="en-US" w:eastAsia="${f.lang}" w:bidi="ar-SA"/></w:rPr></w:rPrDefault>` +
    '<w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault>' +
    '</w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
    `<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="40"/></w:pPr><w:rPr><w:b/><w:bCs/>${size(40)}</w:rPr></w:style>` +
    `<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:bCs/>${size(26)}</w:rPr></w:style>` +
    `<w:style w:type="paragraph" w:customStyle="1" w:styleId="Note"><w:name w:val="Note"/><w:basedOn w:val="Normal"/><w:qFormat/><w:rPr><w:color w:val="595959"/>${size(18)}</w:rPr></w:style>` +
    '<w:style w:type="paragraph" w:customStyle="1" w:styleId="Cell"><w:name w:val="Cell"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="0"/></w:pPr></w:style>' +
    '<w:style w:type="paragraph" w:customStyle="1" w:styleId="CellStrong"><w:name w:val="Cell Strong"/><w:basedOn w:val="Cell"/><w:rPr><w:b/><w:bCs/></w:rPr></w:style>' +
    `<w:style w:type="paragraph" w:styleId="Footer"><w:name w:val="footer"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="0"/><w:jc w:val="center"/></w:pPr><w:rPr><w:color w:val="808080"/>${size(16)}</w:rPr></w:style>` +
    '<w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/><w:rPr><w:color w:val="808080"/><w:u w:val="single"/></w:rPr></w:style>' +
    '</w:styles>'
  );
}

function settingsXml(lang) {
  const f = FONTS[lang] ?? FONTS['zh-Hant'];
  /* settings 子元素的順序：defaultTabStop → characterSpacingControl → compat → themeFontLang */
  return (
    `${XML_HEAD}<w:settings xmlns:w="${NS_W}">` +
    '<w:defaultTabStop w:val="480"/>' +
    '<w:characterSpacingControl w:val="compressPunctuation"/>' +
    '<w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat>' +
    `<w:themeFontLang w:val="en-US" w:eastAsia="${f.lang}"/>` +
    '</w:settings>'
  );
}

function footerXml(footer) {
  const text = footer?.text ? run({ text: footer.url ? `${footer.text}　` : footer.text }) : '';
  const link = footer?.url
    ? `<w:hyperlink r:id="rId1" w:history="1"><w:r><w:rPr><w:rStyle w:val="Hyperlink"/></w:rPr><w:t xml:space="preserve">${esc(footer.url.replace(/^https?:\/\//, ''))}</w:t></w:r></w:hyperlink>`
    : '';
  return `${XML_HEAD}<w:ftr xmlns:w="${NS_W}" xmlns:r="${NS_R}"><w:p><w:pPr><w:pStyle w:val="Footer"/></w:pPr>${text}${link}</w:p></w:ftr>`;
}

const rels = (items) =>
  `${XML_HEAD}<Relationships xmlns="${NS_PR}">${items
    .map(([id, type, target, external]) => `<Relationship Id="${id}" Type="${type}" Target="${esc(target)}"${external ? ' TargetMode="External"' : ''}/>`)
    .join('')}</Relationships>`;

function contentTypesXml() {
  const o = (part, type) => `<Override PartName="${part}" ContentType="${type}"/>`;
  const wml = 'application/vnd.openxmlformats-officedocument.wordprocessingml';
  return (
    `${XML_HEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    o('/word/document.xml', `${wml}.document.main+xml`) +
    o('/word/styles.xml', `${wml}.styles+xml`) +
    o('/word/settings.xml', `${wml}.settings+xml`) +
    o('/word/footer1.xml', `${wml}.footer+xml`) +
    o('/docProps/core.xml', 'application/vnd.openxmlformats-package.core-properties+xml') +
    '</Types>'
  );
}

function coreXml(title, lang, date) {
  const iso = `${date.toISOString().slice(0, 19)}Z`;
  return (
    `${XML_HEAD}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">` +
    `<dc:title>${esc(title)}</dc:title><dc:language>${(FONTS[lang] ?? FONTS['zh-Hant']).lang}</dc:language>` +
    `<dcterms:created xsi:type="dcterms:W3CDTF">${iso}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${iso}</dcterms:modified>` +
    '</cp:coreProperties>'
  );
}

/* ── zip（STORE，不壓縮）────────────────────────────── */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** @param {{ name: string, data: string }[]} files */
function zip(files, date) {
  const enc = new TextEncoder();
  const dosTime = ((date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1)) & 0xffff;
  const dosDate = (((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate()) & 0xffff;
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name);
    const data = enc.encode(f.data);
    const crc = crc32(data);
    const local = new Uint8Array(30 + name.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true); // version needed
    lv.setUint16(6, 0x0800, true); // UTF-8 檔名
    lv.setUint16(8, 0, true); // STORE
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, name.length, true);
    local.set(name, 30);
    const cd = new Uint8Array(46 + name.length);
    const cv = new DataView(cd.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true); // version made by
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint32(42, offset, true);
    cd.set(name, 46);
    chunks.push(local, data);
    central.push(cd);
    offset += local.length + data.length;
  }
  const cdSize = central.reduce((sum, c) => sum + c.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);
  const all = [...chunks, ...central, end];
  const out = new Uint8Array(all.reduce((sum, c) => sum + c.length, 0));
  let at = 0;
  for (const c of all) {
    out.set(c, at);
    at += c.length;
  }
  return out;
}

/**
 * @param {DocxInput} input
 * @returns {Uint8Array}
 */
export function buildDocx({ lang, title, blocks, footer, date = new Date() }) {
  return zip(
    [
      { name: '[Content_Types].xml', data: contentTypesXml() },
      {
        name: '_rels/.rels',
        data: rels([
          ['rId1', `${REL}/officeDocument`, 'word/document.xml'],
          ['rId2', 'http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties', 'docProps/core.xml'],
        ]),
      },
      { name: 'docProps/core.xml', data: coreXml(title, lang, date) },
      { name: 'word/document.xml', data: documentXml(blocks) },
      { name: 'word/styles.xml', data: stylesXml(lang) },
      { name: 'word/settings.xml', data: settingsXml(lang) },
      { name: 'word/footer1.xml', data: footerXml(footer) },
      {
        name: 'word/_rels/document.xml.rels',
        data: rels([
          ['rId1', `${REL}/styles`, 'styles.xml'],
          ['rId2', `${REL}/settings`, 'settings.xml'],
          ['rId3', `${REL}/footer`, 'footer1.xml'],
        ]),
      },
      { name: 'word/_rels/footer1.xml.rels', data: rels(footer?.url ? [['rId1', `${REL}/hyperlink`, footer.url, true]] : []) },
    ],
    date,
  );
}

export const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
