/**
 * 空白需求單（/tools/brief/blank-<類型>.docx、/ja/tools/brief/blank-<類型>.docx）：build 時用同一個產生器輸出。
 * 沒有 JavaScript 時的替代方案，也直接回應「需求單 範本 下載」這類搜尋。沒選的題目附上灰色的選項提示。
 */
import { BRIEF } from '../data/brief.mjs';
import { BRIEF_JA } from '../data/brief.ja.mjs';
import { ZH } from '../i18n/zh-Hant.mjs';
import { JA } from '../i18n/ja.mjs';
import { absUrl } from '../data/site';
import { localize, type Lang } from '../i18n';
import { briefDocx } from './brief.mjs';
import { DOCX_MIME } from './docx.mjs';

export function blankBriefPaths() {
  return BRIEF.kinds.map((k) => ({ params: { file: `blank-${k.id}.docx` } }));
}

export function blankBriefResponse(lang: Lang, file: string) {
  const kindId = file.replace(/^blank-/, '').replace(/\.docx$/, '');
  const bytes = briefDocx({
    lang,
    def: lang === 'ja' ? BRIEF_JA : BRIEF,
    doc: (lang === 'ja' ? JA : ZH).brief.doc,
    kindId,
    blank: true,
    footerUrl: absUrl(localize('/tools/brief/', lang)),
  });
  return new Response(bytes, { headers: { 'Content-Type': DOCX_MIME } });
}
