/**
 * 影片需求單產生器的題目與選項：日文版（/ja/tools/brief/，ヒアリングシート作成ツール）。
 * 結構與 brief.mjs 相同（check 會比對）；標 local 的題目（配信先、ナレーションの言語、予算）依日本的情況另訂選項。
 * 上線前由黃宏瑞校對用語。
 */

/** @typedef {import('./brief.mjs').BriefDef} BriefDef */

const style = {
  id: 'style',
  label: 'テイスト',
  options: [
    { id: 'live', label: '実写風' },
    { id: 'animation', label: 'アニメーション' },
    { id: 'illustration', label: 'イラスト風' },
    { id: 'suggest', label: '制作会社に提案してほしい' },
  ],
};

const voice = {
  id: 'voice',
  label: 'ナレーション・セリフの言語',
  multi: true,
  local: true,
  options: [
    { id: 'ja', label: '日本語' },
    { id: 'en', label: '英語' },
    { id: 'mandarin', label: '中国語' },
    { id: 'none', label: '音声なし', exclusive: true },
  ],
};

const subtitles = {
  id: 'subtitles',
  label: '字幕',
  multi: true,
  options: [
    { id: 'ja', label: '日本語' },
    { id: 'en', label: '英語' },
    { id: 'zh-hant', label: '中国語（繁体字）' },
    { id: 'none', label: '字幕なし', exclusive: true },
  ],
};

/** @type {BriefDef} */
export const BRIEF_JA = {
  kinds: [
    {
      id: 'commercial',
      name: '商業映像',
      summary: '広告、ブランドムービー、商品紹介、イベント告知、MV',
      groups: [
        {
          id: 'video',
          label: '映像',
          questions: [
            {
              id: 'purpose',
              label: '用途',
              options: [
                { id: 'social-ad', label: 'SNS広告' },
                { id: 'brand', label: 'ブランドムービー' },
                { id: 'product', label: '商品紹介（PV）' },
                { id: 'event', label: '展示会やイベントの告知' },
                { id: 'mv', label: 'ミュージックビデオ（MV）' },
                { id: 'other', label: 'その他' },
              ],
            },
            {
              id: 'length',
              label: '尺',
              multi: true,
              options: [
                { id: 'lt30s', label: '30秒以内' },
                { id: '30-60s', label: '30〜60秒' },
                { id: '1-3m', label: '1〜3分' },
                { id: '3-5m', label: '3〜5分' },
                { id: '5m+', label: '5分以上' },
              ],
            },
            style,
          ],
        },
        {
          id: 'placement',
          label: '配信',
          questions: [
            {
              id: 'platform',
              label: '配信先',
              multi: true,
              local: true,
              options: [
                { id: 'youtube', label: 'YouTube' },
                { id: 'instagram', label: 'Instagram' },
                { id: 'x', label: 'X' },
                { id: 'tiktok', label: 'TikTok' },
                { id: 'line', label: 'LINE' },
                { id: 'facebook', label: 'Facebook' },
                { id: 'tver', label: 'TVer' },
                { id: 'web', label: '自社サイトやECサイト' },
                { id: 'screen', label: 'デジタルサイネージや展示会' },
                { id: 'tv', label: 'テレビCM' },
                { id: 'undecided', label: 'まだ決めていない', exclusive: true },
              ],
            },
            {
              id: 'ratio',
              label: '画面比率',
              multi: true,
              options: [
                { id: '16x9', label: '16:9（横）' },
                { id: '9x16', label: '9:16（縦）' },
                { id: '1x1', label: '1:1（正方形）' },
                { id: '4x5', label: '4:5（縦）' },
                { id: 'suggest', label: '配信先に合わせて提案してほしい', exclusive: true },
              ],
            },
            {
              id: 'audience',
              label: '主なターゲット',
              multi: true,
              options: [
                { id: 'consumers', label: '一般消費者' },
                { id: 'business', label: '法人のお客様' },
                { id: 'members', label: '既存の会員やお客様' },
                { id: 'recruits', label: '求職者や社員' },
                { id: 'overseas', label: '海外の視聴者' },
              ],
            },
          ],
        },
        {
          id: 'content',
          label: '内容',
          questions: [
            {
              id: 'script',
              label: '台本',
              options: [
                { id: 'storyboard', label: '絵コンテ付きの完成台本がある' },
                { id: 'outline', label: '台本の構成案がある' },
                { id: 'idea', label: '大まかなアイデアがある' },
                { id: 'from-scratch', label: '企画から相談したい' },
              ],
            },
            {
              id: 'assets',
              label: '提供できる素材',
              multi: true,
              options: [
                { id: 'product-photos', label: '商品写真' },
                { id: 'logo', label: 'ロゴとブランドガイドライン' },
                { id: 'footage', label: '既存の映像素材' },
                { id: 'copy', label: 'コピーや原稿' },
                { id: 'music', label: '音楽' },
                { id: 'likeness', label: '出演者や実在の人物の肖像（本人の許諾が必要）' },
                { id: 'none', label: '特になし', exclusive: true },
              ],
            },
            {
              id: 'sound',
              label: '音声',
              multi: true,
              options: [
                { id: 'narration', label: 'ナレーション' },
                { id: 'dialogue', label: 'セリフ' },
                { id: 'music', label: 'BGM' },
                { id: 'sfx', label: '効果音' },
                { id: 'voice-clone', label: '特定の人物の声（本人の書面による同意が必要）' },
              ],
            },
            voice,
            subtitles,
          ],
        },
        {
          id: 'terms',
          label: 'スケジュールと条件',
          questions: [
            {
              id: 'timeline',
              label: '公開時期',
              options: [
                { id: '2w', label: '2週間以内' },
                { id: '1m', label: '1か月以内' },
                { id: '1-3m', label: '1〜3か月' },
                { id: '3m+', label: '3か月以上' },
                { id: 'undecided', label: 'まだ決めていない' },
              ],
            },
            {
              id: 'budget',
              label: 'ご予算（税抜）',
              local: true,
              options: [
                { id: 'lt100k', label: '10万円以下' },
                { id: '100k-300k', label: '10万〜30万円' },
                { id: '300k-1m', label: '30万〜100万円' },
                { id: '1m-3m', label: '100万〜300万円' },
                { id: 'gt3m', label: '300万円以上' },
                { id: 'undecided', label: 'まだ決めていない' },
              ],
            },
            {
              id: 'portfolio',
              label: '制作会社の実績としての公開',
              options: [
                { id: 'yes', label: '公開してよい' },
                { id: 'after-launch', label: '公開日以降ならよい' },
                { id: 'no', label: '公開しない' },
                { id: 'discuss', label: '相談したい' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'series',
      name: 'ショートドラマ・シリーズ',
      summary: '配信ショートドラマ、シリーズ、短編、予告編',
      groups: [
        {
          id: 'work',
          label: '作品',
          questions: [
            {
              id: 'format',
              label: '形式',
              options: [
                { id: 'platform-series', label: '配信ショートドラマ（連続）' },
                { id: 'series', label: 'シリーズ' },
                { id: 'short', label: '単発の短編' },
                { id: 'trailer', label: '予告編やPR映像' },
              ],
            },
            {
              id: 'genre',
              label: 'ジャンル',
              multi: true,
              options: [
                { id: 'romance', label: '恋愛' },
                { id: 'suspense', label: 'サスペンス' },
                { id: 'fantasy', label: 'ファンタジー' },
                { id: 'period', label: '時代劇' },
                { id: 'scifi', label: 'SF' },
                { id: 'horror', label: 'ホラーや心霊' },
                { id: 'comedy', label: 'コメディ' },
                { id: 'family', label: '家族' },
                { id: 'folklore', label: '民俗や伝承' },
                { id: 'other', label: 'その他' },
              ],
            },
            style,
          ],
        },
        {
          id: 'spec',
          label: '仕様',
          questions: [
            {
              id: 'episodes',
              label: '話数',
              options: [
                { id: '1', label: '1話' },
                { id: 'lt10', label: '10話以下' },
                { id: '10-30', label: '10〜30話' },
                { id: '30-60', label: '30〜60話' },
                { id: 'gt60', label: '60話以上' },
              ],
            },
            {
              id: 'episode-length',
              label: '1話の長さ',
              options: [
                { id: 'lt1m', label: '1分以内' },
                { id: '1-3m', label: '1〜3分' },
                { id: '3-10m', label: '3〜10分' },
                { id: 'gt10m', label: '10分以上' },
              ],
            },
            {
              id: 'ratio',
              label: '画面比率',
              options: [
                { id: '9x16', label: '9:16（縦）' },
                { id: '16x9', label: '16:9（横）' },
                { id: 'platform', label: '配信先の仕様に合わせる' },
              ],
            },
            {
              id: 'platform',
              label: '配信先',
              multi: true,
              options: [
                { id: 'app', label: 'ショートドラマアプリ' },
                { id: 'youtube', label: 'YouTube' },
                { id: 'tiktok-reels', label: 'TikTok または Reels' },
                { id: 'streaming', label: '動画配信サービス' },
                { id: 'undecided', label: 'まだ決めていない', exclusive: true },
              ],
            },
          ],
        },
        {
          id: 'content',
          label: '内容',
          questions: [
            {
              id: 'script',
              label: '脚本',
              options: [
                { id: 'ready', label: '完成した脚本がある' },
                { id: 'outline', label: '各話のあらすじがある' },
                { id: 'idea', label: 'アイデアや世界観だけある' },
                { id: 'from-scratch', label: '企画から相談したい' },
              ],
            },
            {
              id: 'cast',
              label: '主要キャラクターの人数',
              options: [
                { id: '1-2', label: '1〜2人' },
                { id: '3-5', label: '3〜5人' },
                { id: '6+', label: '6人以上' },
              ],
            },
            {
              id: 'theme-song',
              label: '主題歌',
              options: [
                { id: 'yes', label: '必要' },
                { id: 'no', label: '不要' },
                { id: 'undecided', label: 'まだ決めていない' },
              ],
            },
            voice,
            subtitles,
          ],
        },
        {
          id: 'terms',
          label: 'スケジュールと条件',
          questions: [
            {
              id: 'timeline',
              label: '公開時期',
              options: [
                { id: '1m', label: '1か月以内' },
                { id: '1-3m', label: '1〜3か月' },
                { id: '3-6m', label: '3〜6か月' },
                { id: '6m+', label: '6か月以上' },
                { id: 'undecided', label: 'まだ決めていない' },
              ],
            },
            {
              id: 'budget',
              label: 'ご予算（税抜）',
              local: true,
              options: [
                { id: 'lt1m', label: '100万円以下' },
                { id: '1m-3m', label: '100万〜300万円' },
                { id: '3m-10m', label: '300万〜1,000万円' },
                { id: 'gt10m', label: '1,000万円以上' },
                { id: 'undecided', label: 'まだ決めていない' },
              ],
            },
            {
              id: 'rights',
              label: '権利の扱い',
              options: [
                { id: 'commission', label: '制作委託（完成映像の権利は発注者に譲渡）' },
                { id: 'co-develop', label: '共同開発やレベニューシェア' },
                { id: 'discuss', label: '相談したい' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
