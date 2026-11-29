/**
 * 影片需求單：把「題目＋使用者的選擇」組成 Word 檔的區塊與純文字（寄信、複製用）。
 * 瀏覽器（BriefPage.astro 的 script）與 build（空白需求單 src/pages/tools/brief/[file].ts）共用。
 * 題目在 src/data/brief.mjs／brief.ja.mjs，文件的字串在 i18n 的 brief.doc。規劃見 docs/plans/2026-11-29-brief-builder.md §3。
 */
import { buildDocx, CONTENT_WIDTH } from './docx.mjs';

/**
 * @typedef {import('../data/brief.mjs').BriefDef} BriefDef
 * @typedef {import('../data/brief.mjs').BriefKind} BriefKind
 * @typedef {import('../data/brief.mjs').BriefQuestion} BriefQuestion
 * @typedef {Record<string, string[]>} Picks 題目 id → 選到的選項 id
 * @typedef {{
 *   title: Record<string, string>, filename: Record<string, string>, blank: string,
 *   created: string, kind: string, hint: string, joiner: string,
 *   basicTitle: string, basicFields: string[],
 *   overviewTitle: string,
 *   moreTitle: string, moreFields: Record<string, string[]>,
 *   vendorTitle: string, vendorNote: string, vendorFields: string[],
 *   footer: string,
 * }} BriefDocStrings
 */

const LABEL_WIDTH = 2700;
const WIDTHS = [LABEL_WIDTH, CONTENT_WIDTH - LABEL_WIDTH];

/** @param {BriefDef} def */
export function kindOf(def, kindId) {
  return def.kinds.find((k) => k.id === kindId) ?? def.kinds[0];
}

/** 選到的選項標籤，依題目裡的選項順序（不是點選順序） */
export function answerOf(/** @type {BriefQuestion} */ q, /** @type {Picks} */ picks, joiner) {
  const chosen = new Set(picks[q.id] ?? []);
  return q.options
    .filter((o) => chosen.has(o.id))
    .map((o) => o.label)
    .join(joiner);
}

export function filenameOf(/** @type {BriefDocStrings} */ doc, kindId, date) {
  return `${doc.filename[kindId]}_${date || doc.blank}.docx`;
}

/**
 * Word 檔。blank：空白需求單（沒有日期，沒選的題目附上灰色的選項提示）
 * @param {{ lang: 'zh-Hant' | 'ja', def: BriefDef, doc: BriefDocStrings, kindId: string, picks?: Picks, date?: string, blank?: boolean, footerUrl?: string }} args
 */
export function briefDocx({ lang, def, doc, kindId, picks = {}, date = '', blank = false, footerUrl }) {
  const kind = kindOf(def, kindId);
  const label = (text) => ({ runs: [{ text }], shade: true });
  const value = (text, hint) => ({ runs: text ? [{ text }] : hint ? [{ text: hint, hint: true }] : [] });

  const overviewRows = [{ cells: [label(doc.kind), value(kind.name)] }];
  for (const g of kind.groups) {
    overviewRows.push({ cells: [{ runs: [{ text: g.label }], span: 2, shade: true, bold: true }] });
    for (const q of g.questions) {
      const hint = blank ? `${doc.hint}${q.options.map((o) => o.label).join(doc.joiner)}` : '';
      overviewRows.push({ cells: [label(q.label), value(answerOf(q, picks, doc.joiner), hint)] });
    }
  }

  const more = doc.moreFields[kind.id] ?? [];
  /** @type {import('./docx.mjs').Block[]} */
  const blocks = [
    { type: 'title', text: doc.title[kind.id] },
    { type: 'meta', text: `${doc.created}${date}` },
    { type: 'heading', text: doc.basicTitle },
    { type: 'table', widths: WIDTHS, rows: doc.basicFields.map((f) => ({ cells: [label(f), value('')], minHeight: 480 })) },
    { type: 'heading', text: doc.overviewTitle },
    { type: 'table', widths: WIDTHS, rows: overviewRows },
    { type: 'heading', text: doc.moreTitle },
    {
      type: 'table',
      widths: WIDTHS,
      rows: more.map((f, i) => ({ cells: [label(f), value('')], minHeight: i === more.length - 1 ? 1400 : 680 })),
    },
    { type: 'heading', text: doc.vendorTitle },
    { type: 'note', text: doc.vendorNote },
    { type: 'table', widths: WIDTHS, rows: doc.vendorFields.map((f) => ({ cells: [label(f), value('')], minHeight: 1000 })) },
  ];

  return buildDocx({
    lang,
    title: doc.title[kind.id],
    blocks,
    footer: { text: doc.footer, url: footerUrl },
    date: date ? new Date(`${date}T12:00:00`) : new Date(),
  });
}

/**
 * 純文字版（寄信與複製用）：沒選的題目冒號後面留空，跟洽詢頁的 Email 範本一樣
 * @param {{ def: BriefDef, doc: BriefDocStrings, kindId: string, picks?: Picks, date?: string }} args
 */
export function briefText({ def, doc, kindId, picks = {}, date = '' }) {
  const kind = kindOf(def, kindId);
  const lines = [`${doc.title[kind.id]}${date ? `（${date}）` : ''}`, `${doc.kind}：${kind.name}`];
  for (const g of kind.groups) {
    lines.push('', `【${g.label}】`);
    for (const q of g.questions) lines.push(`${q.label}：${answerOf(q, picks, doc.joiner)}`);
  }
  return lines.join('\n');
}

/** 已回答的題數與總題數 */
export function progressOf(/** @type {BriefDef} */ def, kindId, /** @type {Picks} */ picks) {
  const qs = kindOf(def, kindId).groups.flatMap((g) => g.questions);
  return { done: qs.filter((q) => (picks[q.id] ?? []).length > 0).length, total: qs.length };
}
