/**
 * 影片需求單產生器（/tools/brief/）的題目與選項：繁中版。規劃見 docs/plans/2026-11-29-brief-builder.md §2。
 *
 * 寫成 .mjs 是因為 scripts/check-integrity.mjs 要比對日文版（brief.ja.mjs）。
 * 結構規則（check 會擋）：兩個語言的 kinds、groups、questions 的 id 與順序相同，multi 相同；
 * 沒有標 local 的題目，選項 id 也要相同（順序可以不同）。標 local 的題目（平台、配音語言、預算）各語言自己定選項。
 *
 * multi：可複選。exclusive：選了它就清掉同一題的其他選項（例：「都沒有」）。
 * 措辭與預算區間上線前請兩位創辦人確認（規劃 §8）。
 */

/**
 * @typedef {{ id: string, label: string, exclusive?: boolean }} BriefOption
 * @typedef {{ id: string, label: string, multi?: boolean, local?: boolean, options: BriefOption[] }} BriefQuestion
 * @typedef {{ id: string, label: string, questions: BriefQuestion[] }} BriefGroup
 * @typedef {{ id: string, name: string, summary: string, groups: BriefGroup[] }} BriefKind
 * @typedef {{ kinds: BriefKind[] }} BriefDef
 */

const style = {
  id: 'style',
  label: '風格',
  options: [
    { id: 'live', label: '寫實' },
    { id: 'animation', label: '動畫' },
    { id: 'illustration', label: '插畫風' },
    { id: 'suggest', label: '請製作方建議' },
  ],
};

const voice = {
  id: 'voice',
  label: '配音語言',
  multi: true,
  local: true,
  options: [
    { id: 'mandarin', label: '華語' },
    { id: 'taiwanese', label: '台語' },
    { id: 'en', label: '英語' },
    { id: 'ja', label: '日語' },
    { id: 'none', label: '不需要配音', exclusive: true },
  ],
};

const subtitles = {
  id: 'subtitles',
  label: '字幕',
  multi: true,
  options: [
    { id: 'zh-hant', label: '繁體中文' },
    { id: 'en', label: '英文' },
    { id: 'ja', label: '日文' },
    { id: 'none', label: '不需要字幕', exclusive: true },
  ],
};

/** @type {BriefDef} */
export const BRIEF = {
  kinds: [
    {
      id: 'commercial',
      name: '商業影片',
      summary: '廣告、品牌形象片、產品介紹、活動宣傳、MV',
      groups: [
        {
          id: 'video',
          label: '影片',
          questions: [
            {
              id: 'purpose',
              label: '用途',
              options: [
                { id: 'social-ad', label: '社群廣告' },
                { id: 'brand', label: '品牌形象片' },
                { id: 'product', label: '產品介紹（PV）' },
                { id: 'event', label: '展覽與活動宣傳' },
                { id: 'mv', label: '音樂 MV' },
                { id: 'other', label: '其他' },
              ],
            },
            {
              id: 'length',
              label: '片長',
              multi: true,
              options: [
                { id: '6s', label: '6 秒' },
                { id: '15s', label: '15 秒' },
                { id: '30s', label: '30 秒' },
                { id: '60s', label: '60 秒' },
                { id: '1-3m', label: '1～3 分鐘' },
                { id: '3m+', label: '3 分鐘以上' },
              ],
            },
            style,
          ],
        },
        {
          id: 'placement',
          label: '投放',
          questions: [
            {
              id: 'platform',
              label: '投放平台',
              multi: true,
              local: true,
              options: [
                { id: 'youtube', label: 'YouTube' },
                { id: 'instagram', label: 'Instagram' },
                { id: 'facebook', label: 'Facebook' },
                { id: 'tiktok', label: 'TikTok' },
                { id: 'line', label: 'LINE' },
                { id: 'web', label: '官網或電商頁' },
                { id: 'screen', label: '實體螢幕或展場' },
                { id: 'tv', label: '電視' },
                { id: 'undecided', label: '還不確定', exclusive: true },
              ],
            },
            {
              id: 'ratio',
              label: '畫面比例',
              multi: true,
              options: [
                { id: '16x9', label: '16:9 橫式' },
                { id: '9x16', label: '9:16 直式' },
                { id: '1x1', label: '1:1 方形' },
                { id: '4x5', label: '4:5 直式' },
                { id: 'suggest', label: '請製作方依平台建議', exclusive: true },
              ],
            },
            {
              id: 'audience',
              label: '主要受眾',
              multi: true,
              options: [
                { id: 'consumers', label: '一般消費者' },
                { id: 'business', label: '企業客戶' },
                { id: 'members', label: '既有會員或顧客' },
                { id: 'recruits', label: '求職者或員工' },
                { id: 'overseas', label: '海外觀眾' },
              ],
            },
          ],
        },
        {
          id: 'content',
          label: '內容',
          questions: [
            {
              id: 'script',
              label: '腳本',
              options: [
                { id: 'ready', label: '已有腳本' },
                { id: 'idea', label: '有初步想法' },
                { id: 'from-scratch', label: '需要從企劃開始' },
              ],
            },
            {
              id: 'assets',
              label: '可提供的素材',
              multi: true,
              options: [
                { id: 'product-photos', label: '產品照片' },
                { id: 'logo', label: 'Logo 與品牌規範' },
                { id: 'footage', label: '既有影片素材' },
                { id: 'copy', label: '文案' },
                { id: 'music', label: '音樂' },
                { id: 'likeness', label: '代言人或真人肖像（需本人授權）' },
                { id: 'none', label: '都沒有', exclusive: true },
              ],
            },
            {
              id: 'sound',
              label: '聲音',
              multi: true,
              options: [
                { id: 'narration', label: '旁白' },
                { id: 'dialogue', label: '角色對白' },
                { id: 'music', label: '配樂' },
                { id: 'sfx', label: '音效' },
                { id: 'voice-clone', label: '使用特定人的聲音（需本人書面同意）' },
              ],
            },
            voice,
            subtitles,
          ],
        },
        {
          id: 'terms',
          label: '時程與條件',
          questions: [
            {
              id: 'timeline',
              label: '上線時程',
              options: [
                { id: '2w', label: '2 週內' },
                { id: '1m', label: '1 個月內' },
                { id: '1-3m', label: '1～3 個月' },
                { id: '3m+', label: '3 個月以上' },
                { id: 'undecided', label: '還沒決定' },
              ],
            },
            {
              id: 'budget',
              label: '預算（新台幣，未稅）',
              local: true,
              options: [
                { id: 'lt10k', label: '1 萬元以下' },
                { id: '10k-30k', label: '1～3 萬元' },
                { id: '30k-100k', label: '3～10 萬元' },
                { id: '100k-300k', label: '10～30 萬元' },
                { id: 'gt300k', label: '30 萬元以上' },
                { id: 'undecided', label: '還沒決定' },
              ],
            },
            {
              id: 'portfolio',
              label: '製作方可否公開作品',
              options: [
                { id: 'yes', label: '可以' },
                { id: 'after-launch', label: '上線後可以' },
                { id: 'no', label: '不可以' },
                { id: 'discuss', label: '需要討論' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'series',
      name: '短劇與影集',
      summary: '平台短劇、影集、單集短片、預告',
      groups: [
        {
          id: 'work',
          label: '作品',
          questions: [
            {
              id: 'format',
              label: '形式',
              options: [
                { id: 'platform-series', label: '平台連續短劇' },
                { id: 'series', label: '影集' },
                { id: 'short', label: '單集短片' },
                { id: 'trailer', label: '預告或宣傳短片' },
              ],
            },
            {
              id: 'genre',
              label: '題材',
              multi: true,
              options: [
                { id: 'romance', label: '愛情' },
                { id: 'suspense', label: '懸疑' },
                { id: 'fantasy', label: '奇幻' },
                { id: 'period', label: '古裝' },
                { id: 'scifi', label: '科幻' },
                { id: 'horror', label: '恐怖或靈異' },
                { id: 'comedy', label: '喜劇' },
                { id: 'family', label: '家庭' },
                { id: 'folklore', label: '民俗' },
                { id: 'other', label: '其他' },
              ],
            },
            style,
          ],
        },
        {
          id: 'spec',
          label: '規格',
          questions: [
            {
              id: 'episodes',
              label: '集數',
              options: [
                { id: '1', label: '單集' },
                { id: 'lt10', label: '10 集以下' },
                { id: '10-30', label: '10～30 集' },
                { id: '30-60', label: '30～60 集' },
                { id: 'gt60', label: '60 集以上' },
              ],
            },
            {
              id: 'episode-length',
              label: '單集長度',
              options: [
                { id: 'lt1m', label: '1 分鐘以內' },
                { id: '1-3m', label: '1～3 分鐘' },
                { id: '3-10m', label: '3～10 分鐘' },
                { id: 'gt10m', label: '10 分鐘以上' },
              ],
            },
            {
              id: 'ratio',
              label: '畫面比例',
              options: [
                { id: '9x16', label: '9:16 直式' },
                { id: '16x9', label: '16:9 橫式' },
                { id: 'platform', label: '依平台規格' },
              ],
            },
            {
              id: 'platform',
              label: '上架平台',
              multi: true,
              options: [
                { id: 'app', label: '短劇 App' },
                { id: 'youtube', label: 'YouTube' },
                { id: 'tiktok-reels', label: 'TikTok 或 Reels' },
                { id: 'streaming', label: '串流平台' },
                { id: 'undecided', label: '還沒決定', exclusive: true },
              ],
            },
          ],
        },
        {
          id: 'content',
          label: '內容',
          questions: [
            {
              id: 'script',
              label: '劇本',
              options: [
                { id: 'ready', label: '已有完整劇本' },
                { id: 'outline', label: '有分集大綱' },
                { id: 'idea', label: '只有點子或世界觀' },
                { id: 'from-scratch', label: '需要從企劃開始' },
              ],
            },
            {
              id: 'cast',
              label: '主要角色人數',
              options: [
                { id: '1-2', label: '1～2 人' },
                { id: '3-5', label: '3～5 人' },
                { id: '6+', label: '6 人以上' },
              ],
            },
            {
              id: 'theme-song',
              label: '主題曲',
              options: [
                { id: 'yes', label: '需要' },
                { id: 'no', label: '不需要' },
                { id: 'undecided', label: '還沒決定' },
              ],
            },
            voice,
            subtitles,
          ],
        },
        {
          id: 'terms',
          label: '時程與條件',
          questions: [
            {
              id: 'timeline',
              label: '上線時程',
              options: [
                { id: '1m', label: '1 個月內' },
                { id: '1-3m', label: '1～3 個月' },
                { id: '3-6m', label: '3～6 個月' },
                { id: '6m+', label: '6 個月以上' },
                { id: 'undecided', label: '還沒決定' },
              ],
            },
            {
              id: 'budget',
              label: '預算（新台幣，未稅）',
              local: true,
              options: [
                { id: 'lt300k', label: '30 萬元以下' },
                { id: '300k-1m', label: '30～100 萬元' },
                { id: '1m-3m', label: '100～300 萬元' },
                { id: 'gt3m', label: '300 萬元以上' },
                { id: 'undecided', label: '還沒決定' },
              ],
            },
            {
              id: 'rights',
              label: '權利安排',
              options: [
                { id: 'commission', label: '委製（成片權利轉讓給委託方）' },
                { id: 'co-develop', label: '共同開發或分潤' },
                { id: 'discuss', label: '需要討論' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
