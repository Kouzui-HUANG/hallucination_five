/**
 * 繁體中文介面與頁面字串（預設語言）。
 *
 * ja.mjs 要有一模一樣的鍵、同樣型別、陣列長度相同；scripts/check-integrity.mjs 會比對，缺漏就擋部署。
 * 需要帶入資料的字串寫成函式。這個檔不 import 任何東西（check 腳本是純 Node，讀不了 TS）。
 */

export const ZH = {
  meta: {
    brand: '幻五映像 HALLUCINATION FIVE',
    /** 首頁 <title>：`${brand}｜${homeSuffix}` */
    homeSuffix: 'AI 影片製作：廣告、MV 與短劇',
    /** 長版站台描述：首頁 meta、Organization schema */
    description:
      '幻五映像（HALLUCINATION FIVE）由幻詠工作室與 5Y工作室合夥成立，承接 AI 影片製作與外包：AI 商業廣告、MV、平台短劇與影集，並提供 AI 影片課程、企業內訓與 AI 導入顧問。',
    ogImageAlt: (/** @type {string} */ title) => `${title} 分享縮圖`,
  },

  layout: {
    tagline: '畫面交給 AI，故事留給人。',
    skip: '跳至主要內容',
    homeAria: (/** @type {string} */ brand) => `${brand} 首頁`,
    navAria: '主選單',
    nav: { works: '作品', services: '服務', about: '關於', contact: '聯絡' },
    cta: '專案洽詢',
    menu: '選單',
    menuOpen: '開啟選單',
    menuAria: '行動版選單',
    langAria: '語言',
    footerBlurb: 'AI 影片製作（廣告、MV 與短劇），以及 AI 影片課程與導入顧問。',
    city: '台北',
    footServices: '服務',
    footCompany: '公司',
    footRelated: '相關計畫',
    footTools: '工具',
    briefLink: '影片需求單產生器',
    /** 外包專頁（/ai-video-production/）的連結文字：頁尾服務欄、服務頁常見問題旁、需求單頁、服務總覽共用 */
    outsourcingLink: 'AI 影片製作外包須知',
    aboutLink: '關於幻五',
    contactLink: '洽詢',
    privacyLink: '隱私權政策',
    /** 連到中文站時補一句語言提示（繁中頁不需要） */
    directoryNote: '',
    taxId: (/** @type {string} */ id) => `・統一編號 ${id}`,
    renamePending: (/** @type {string} */ legal, /** @type {string} */ next) => `${legal}（更名為${next}登記中）`,
  },

  /** 語言切換：label 是頁首的單字，name 是給螢幕報讀器的全名 */
  langSwitch: { label: '中', name: '繁體中文' },

  crumbs: {
    aria: '麵包屑',
    home: '首頁',
    works: '作品',
    services: '服務',
    about: '關於幻五',
    team: '創辦人',
    contact: '洽詢',
    privacy: '隱私權政策',
  },

  categories: { commercial: '廣告', mv: 'MV', series: '短劇', short: '短片', animation: '動畫' },

  cards: {
    director: '導演',
    collab: '協作',
    commissioned: (/** @type {string} */ platform) => `${platform} 委製`,
    episodes: (/** @type {number} */ n) => `全 ${n} 集`,
    /** 日文頁的作品卡連到繁中作品頁時加的標示；繁中頁留空 */
    zhPage: '',
    listSep: '、',
    nameSep: '・',
  },

  cta: {
    title: '有一個想拍的故事？',
    lead: '告訴我們用途、片長與時程，我們會在兩個工作天內回覆。',
    button: '專案洽詢',
  },

  serviceList: { for: '適合：' },

  process: {
    aria: '製作流程六個步驟（可左右捲動）',
    key: '幻五的方法',
    link: '看實際範例',
    note: 'AI 負責生成，導演負責判斷。工具會換代，判斷力不會。',
  },

  awards: { photoLabel: '獎狀' },

  person: { link: (/** @type {string} */ name) => `認識${name.slice(1)}` },

  home: {
    heroTitle: { line1: '畫面交給 AI，', pre: '故事留給', em: '人', post: '。' },
    heroLead: {
      before: '幻五映像由幻詠工作室與 5Y工作室合夥成立。從品牌廣告、音樂 MV 到',
      nobr: '三十集',
      after: '的平台短劇，我們先把故事寫好，再讓 AI 把畫面做出來。',
    },
    ctaWorks: '觀看作品',
    reelPause: '暫停背景動態',
    reelPlay: '播放背景動態',
    worksTitle: '精選作品',
    worksAll: '全部作品',
    moreTitle: '更多作品',
    moreHint: '滑過顯影',
    statsAria: '幻五的數字',
    stats: (/** @type {number} */ winners, /** @type {number} */ shortlisted) => [
      { value: '60', unit: '集', label: '平台短劇委製', note: '金魚短劇兩部，各 30 集' },
      { value: String(winners), unit: '座', label: 'AI 影像競賽獎項', note: `另有 ${shortlisted} 項入圍與入選` },
      { value: '13', unit: '年', label: '3D 與數位影像資歷', note: '3D 動態預演驅動 AI 生成' },
      { value: '中・日', unit: '', label: '雙語製作與提案', note: '日文原創歌詞 MV 獲第一名' },
    ],
    servicesTitle: '我們做的事',
    servicesAll: '服務總覽',
    processTitle: '製作流程',
    awardsTitle: '獲獎紀錄',
    teamTitle: '創辦人',
    teamAll: '關於幻五',
    partnersTitle: '合作過的品牌與平台',
    ctaSecondary: '企業內訓洽詢',
  },

  works: {
    title: '作品',
    seoTitle: '作品｜AI 廣告、MV、短劇與動畫',
    description:
      '幻五映像的作品：AI 廣告、MV、平台短劇、短片與動畫，包括 GMI Cloud × Wan × DV ASIA 大賽第二名的《間合》、Bouquet wiz AI MV 專業賽第一名的《メモリー・ショップの黄昏》。',
    lead: '廣告、MV、短劇、短片與動畫。作品頁標出導演、客戶或平台，以及能確認的主要 AI 工具。',
    listAria: '作品列表',
    filterAria: '依類別篩選',
    all: '全部',
    hint: '滑過顯影',
  },

  services: {
    title: '服務',
    seoTitle: '服務｜AI 廣告、短劇製作、課程內訓與導入顧問',
    description:
      '幻五映像的四項服務：AI 商業影片製作、短劇與影集、AI 影片課程與企業內訓、生成式 AI 導入顧問。從需求訪談、腳本、3D 動態預演到剪輯交付。',
    heading: '我們做的事',
    lead: '從一支 15 秒的廣告、三十集的平台短劇，到幫你的團隊把 AI 用進日常工作。四項服務背後是同一套方法：故事先寫好，設定先做足，每一格畫面都由人判斷。',
    schemaName: '幻五映像的服務',
    listAria: '服務項目',
    processTitle: '影像製作流程',
    processLink: '看作品',
    ctaSecondary: '企業內訓洽詢',
    /** 頁首導言下方的一行：連到外包專頁（連結文字是 layout.outsourcingLink） */
    outsourcingNote: { before: '第一次把 AI 影片外包出去？先看', after: '：流程、費用、交期與著作權。' },
  },

  service: {
    forWho: '適合',
    deliverTitle: '交付內容',
    coursesTitle: '公開課程',
    teacher: '講師',
    courseLink: '課程介紹與報名',
    coursesNote: '報名與付款在合作平台完成。企業包班與內訓請直接洽詢。',
    relatedTitle: '相關作品',
    relatedAll: '全部作品',
    processTitle: '製作流程',
    faqTitle: '常見問題',
    faqNote: { before: '其他問題，歡迎來信 ', after: '。' },
    othersTitle: '其他服務',
    briefCta: '先整理需求單',
  },

  about: {
    title: '關於幻五',
    seoTitle: '關於幻五映像｜幻詠工作室 × 5Y工作室',
    description:
      '幻五映像由黃宏瑞的幻詠工作室與林仲彥的 5Y工作室合夥成立，前身為幻詠資訊。公司沿革、名字的由來、我們相信的事與公司資訊。',
    lead: '幻五映像由幻詠工作室與 5Y工作室合夥成立。一個從文字與角色設定走進影像，一個從 3D 動態走進 AI；我們把兩套方法放在同一條製作線上。',
    nameTitle: '名字的由來',
    nameBody: [
      '「幻」取自幻詠，「五」取自 5Y。兩個工作室的名字各留一個字，合成幻五。',
      '英文名 HALLUCINATION 是生成式 AI 的「幻覺」：在 AI 圈它是要修掉的缺陷，在影像創作裡，它是想像力的來源。我們做的事，就是把幻覺導演成故事。',
    ],
    historyTitle: '沿革',
    history: (/** @type {{ renamePending: boolean, newLegalName: string }} */ c) => [
      { year: '2025', text: '黃宏瑞成立幻詠資訊有限公司，全職投入 AI 生成內容。' },
      { year: '2025', text: '林仲彥以 5Y Studio 為名投入 AI 影片，為品牌與展覽製作 AI 廣告。' },
      { year: '2025', text: '兩人的作品分別在 Bouquet wiz AI MV 專業賽、愛奇藝 AI 短片創作大賽、Artiver AI Art Awards 獲獎與入圍。' },
      { year: '2026', text: '兩人同隊參加 GMI Cloud × Wan × DV ASIA AI 影視職人創作大賽，以《間合》拿下第二名。' },
      { year: '2026', text: '為短劇平台金魚短劇 KIMHIT 製作兩部各 30 集的 AI 短劇。' },
      { year: '2026', text: '合夥成立幻五映像，幻詠資訊有限公司改制為幻詠資訊股份有限公司。' },
      {
        year: '2026',
        text: c.renamePending ? `公司更名為${c.newLegalName}，登記中。` : `公司更名為${c.newLegalName}。`,
      },
    ],
    beliefsTitle: '我們相信的事',
    beliefs: [
      { title: '故事先於工具', body: '先把故事寫好，再決定哪些畫面交給 AI。工具幾個月就換代，好故事不會過期。' },
      { title: '每一格都經過人的判斷', body: 'AI 負責生成，導演負責挑選、重做與修正。交出去的每一格畫面，都有人看過、選過。' },
      { title: '說清楚用了什麼工具', body: '作品頁標出能確認的主要 AI 工具；交付時也會說明製作過程用到的工具與音樂來源。' },
      { title: '肖像與權利先講清楚', body: '不使用未經同意的真人肖像與聲音；委製作品的權利歸屬與使用範圍寫進合約。' },
    ],
    teamTitle: '創辦人',
    companyTitle: '公司資訊',
    table: {
      name: '公司名稱',
      taxId: '統一編號',
      brand: '品牌',
      founders: '共同創辦人',
      services: '服務項目',
      servicesValue: '商業影片製作、短劇與影集、課程與企業內訓、AI 導入顧問',
      area: '服務地區與語言',
      areaValue: '台灣、日本／中文、日文',
      email: '聯絡信箱',
    },
    relatedTitle: '相關計畫',
    related: {
      before: '創辦人黃宏瑞以個人名義主編',
      after: '，收錄以 AI 工具進行影視創作的台灣創作者。',
      second:
        '圖鑑收錄的 No.001 林仲彥與 No.002 黃宏瑞，就是本公司的兩位共同創辦人；兩人的條目與其他創作者適用同一套收錄準則。',
    },
  },

  team: {
    sameAs: {
      youtube: 'YouTube',
      instagram: 'Instagram',
      threads: 'Threads',
      facebook: 'Facebook',
      directory: '台灣AI影視創作者圖鑑條目',
    },
    vocus: '方格子沙龍',
    numbersAria: (/** @type {string} */ name) => `${name}的數字`,
    aboutTitle: (/** @type {string} */ name) => `關於${name}`,
    worksTitle: '代表作',
    worksAll: '全部作品',
    awardsTitle: '獲獎',
    timelineTitle: '經歷',
    linksTitle: '其他連結',
    ctaTitle: (/** @type {string} */ name) => `想找${name.slice(1)}合作？`,
  },

  contact: {
    title: '洽詢',
    seoTitle: '專案洽詢｜AI 廣告、短劇、內訓與顧問',
    description: 'AI 商業影片、短劇與影集、課程與企業內訓、AI 導入顧問的洽詢方式。告訴我們用途、片長與時程，我們會在兩個工作天內回覆。',
    heading: '有一個想拍的故事？',
    lead: '專案、內訓或顧問，都可以從這裡開始。告訴我們用途、片長與時程，我們會在兩個工作天內回覆。',
    fields: ['姓名', '公司／單位', '電話（選填）', '用途與受眾', '片長或集數', '期望上線日', '預算範圍', '參考影片連結'],
    subject: (/** @type {string} */ name) => `【${name}洽詢】`,
    serviceLine: (/** @type {string} */ name) => `服務類型：${name}`,
    bodyLabel: '專案說明：',
    other: { name: '其他', summary: '媒體採訪、合作提案或其他問題' },
    formTitle: '幻五映像洽詢表單',
    formNote: '表單顯示不完整？',
    formOpen: '在新分頁開啟',
    mailTitle: '寄信給我們',
    mailLead: '選擇洽詢類型，會開啟已經帶好主旨與欄位的郵件，填好就能寄出。',
    tipsTitle: '洽詢時請附上',
    tips: [
      { label: '用途與受眾', text: '這支影片要放在哪裡、給誰看。' },
      { label: '片長或集數', text: '廣告秒數、MV 長度，或短劇的集數與單集長度。' },
      { label: '期望上線日', text: '有固定檔期的案子，請先告訴我們日期。' },
      { label: '預算範圍', text: '大概的區間就好，方便我們提出合適的做法。' },
      { label: '參考影片', text: '喜歡的風格或作品連結，比形容詞更準確。' },
    ],
    briefNote: { before: '還沒想好要怎麼說明？可以先用', link: '影片需求單產生器', after: '整理用途、平台、片長與預算，下載 Word 後附在信裡。' },
  },

  privacy: {
    title: '隱私權政策',
    description: '幻五映像官網如何處理你寄來的洽詢資料、影片嵌入與字型載入。本站不使用分析工具與追蹤 cookie。',
    intro: (/** @type {string} */ legalName, /** @type {string} */ date) =>
      `本政策說明${legalName}（以下稱「幻五映像」）的官網如何處理你的資料。最後更新：${date}。`,
    sections: [
      {
        h: '我們蒐集的資料',
        p: '只有你主動寄給我們的洽詢內容：姓名、公司、聯絡方式與專案說明。這些資料只用來回覆洽詢、報價與執行專案，不會提供給第三方，也不會用於行銷。',
      },
      { h: '分析工具與 cookie', p: '本站目前不使用網站分析工具，也不設定追蹤用的 cookie。' },
      {
        h: '影片嵌入',
        p: '作品頁的影片以 youtube-nocookie.com 嵌入，而且要你按下播放鍵才會載入。載入之後，YouTube 會依它自己的隱私權政策處理資料。',
      },
      { h: '字型', p: '本站的英文字型由 Google Fonts 提供；載入時，Google 會取得你的 IP 位址等連線資訊。' },
      { h: '外部連結', p: '本站連到的外部網站（YouTube、社群平台、課程平台等）各有自己的隱私權政策，不在本政策範圍內。' },
    ],
    contactTitle: '聯絡我們',
    contact: { before: '想查詢、更正或刪除你寄給我們的資料，請來信 ', after: '。' },
  },
  /**
   * /process/script/：製作流程第 2 步「腳本與分鏡」的方法頁（版面在 src/views/ProcessScriptPage.astro）
   * 流程圖是內部工作流程的簡化版：每個代理只寫角色、一句原則、產出與人工確認點。
   * 刻意不寫 skill 名稱、知識庫檔名、內部審稿的關卡清單與數量、失敗檢查的項目、提示詞的欄位格式與字數上限。
   */
  processScript: {
    title: '腳本與分鏡',
    seoTitle: '腳本與分鏡：四個自研 AI 代理，從一句點子寫到影片提示詞',
    description: (/** @type {number} */ agents, /** @type {number} */ checks) =>
      `幻五把腳本與分鏡交給 ${agents} 個自研的 AI 代理：編劇、片名企劃、分鏡、提示詞，從一句點子寫到影片模型讀得懂的提示詞，中間有 ${checks} 個人工確認點。`,
    meta: '製作流程第 2 步',
    lead: 'AI 影片好不好看，很多在按下生成之前就決定了：故事有沒有寫好，鏡頭有沒有想清楚。',
    spec: {
      scope: '範圍',
      scopeValue: '一句點子到影片提示詞',
      agents: 'AI 代理',
      agentsUnit: ' 個，皆為自研',
      checks: '人工確認',
      checksUnit: ' 處',
      output: '產出',
      outputValue: '文字，不直接生成畫面',
    },
    flowTitle: '從一句點子到影片提示詞',
    intro:
      '幻五把這一步交給四個自研的 AI 代理技能（Agent Skill），分成兩段：前段把點子寫成劇本、取好片名，後段把劇本拆成鏡頭，再轉成影片模型讀得懂的提示詞。每一段的成果都由人確認，才交給下一段。',
    agentLabel: 'AI 代理',
    outputTag: '產出',
    checkTag: '人工確認',
    /** 兩段流程；kind 是 io（輸入、產出）或 agent（AI 代理），checks 是人工確認點 */
    lanes: [
      {
        id: 'story',
        name: '故事',
        sub: '把點子寫成劇本',
        nodes: [
          { kind: 'io', label: '輸入', text: '一句點子、角色或故事大綱' },
          {
            kind: 'agent',
            no: '01',
            name: '編劇',
            body: '開寫前先問清楚設定、劇情與長度。交出來的初稿，已經在內部經過多輪審稿。',
            output: '劇本初稿',
            checks: ['回答提問', '讀劇本'],
          },
          {
            kind: 'agent',
            no: '02',
            name: '片名企劃',
            body: '讀完劇本、確認結局才取名。片名只承諾劇本給得出的內容，也不洩漏該藏的轉折。',
            output: '3～5 個片名提案',
            checks: ['選定片名'],
          },
          { kind: 'io', label: '產出', text: '定稿的劇本與片名' },
        ],
      },
      {
        id: 'picture',
        name: '畫面',
        sub: '把劇本變成鏡頭',
        nodes: [
          { kind: 'io', label: '輸入', text: '定稿的劇本' },
          {
            kind: 'agent',
            no: '03',
            name: '分鏡',
            body: '把內心戲轉成看得見的動作與物件，再拆成鏡頭。露出最少，留給觀眾自己推論。',
            output: '中文分鏡腳本',
            checks: ['審分鏡腳本'],
          },
          {
            kind: 'agent',
            no: '04',
            name: '提示詞',
            body: '先鎖住角色外觀、場景與畫風，再寫動作、運鏡與聲音，讓每個鏡頭前後一致。',
            output: '影片提示詞',
            checks: [],
          },
          { kind: 'io', label: '交給', text: '影片模型生成' },
        ],
      },
    ],
    caption: '標出由人把關的地方。四個代理都只產出文字，不直接生成畫面。',
    whyTitle: '為什麼拆成四個代理',
    why: [
      '一份萬用的提示詞，很難同時把故事寫好、把鏡頭想清楚，又顧到影片模型的讀法。拆成四個代理，每個只做一件事，寫作規則與檢查也只針對那一件事。',
      '中間的劇本與分鏡腳本都是人讀得懂的中文：哪一段不對就改哪一段，改一個鏡頭不必重寫整份提示詞。故事成不成立、鏡頭該藏什麼，留給人判斷。',
    ],
    processTitle: '在製作流程裡的位置',
    servicesLink: '服務總覽',
    ctaTitle: '只有一句點子，也可以開始',
    ctaLead: '告訴我們用途、片長與時程。還沒有腳本也沒關係，我們會從故事開始一起整理。',
    ctaSecondary: '商業影片洽詢',
  },

  /** 製作流程 FRAME 04 的方法頁：角色資產（/process/design/）。量測數字在 src/views/ProcessDesignPage.astro */
  processDesign: {
    crumb: '角色資產',
    title: '角色資產不是一張圖片',
    seoTitle: '角色資產不是一張圖片：先建 3D 模型，AI 角色轉到側面也不走樣',
    description: (/** @type {string} */ without, /** @type {string} */ withModel) =>
      `一張角色圖只定義了一個角度。幻五先以照片為準建立人物的 3D 模型，再用模型做出多角度設定圖交給影片模型；實測側臉輪廓與模型的平均偏差，從 ${without} mm 降到 ${withModel} mm。`,
    meta: '製作流程第 4 步',
    lead: 'AI 影片裡的角色，最常在側面走樣。一張正面的角色圖看不出鼻樑多高、嘴唇與下巴的前後位置，換到側面，AI 只能用猜的。',
    spec: {
      source: '起點',
      sourceValue: '一張正面照片',
      fit: '3D 模型的特徵點誤差',
      profile: '側臉輪廓的平均偏差',
      /** 兩個數字之間的箭頭給螢幕閱讀器讀的字（不用模型 → 用模型） */
      profileTo: '降到',
      output: '產出',
      outputValue: '3D 模型、多角度設定圖',
    },

    flowTitle: '從一張照片到能演戲的角色',
    intro:
      '一張好看的角色圖，只證明了一個角度看起來對。影片裡的角色要轉頭、側身、走過鏡頭，需要的是一組從任何角度都能對照的素材：3D 模型定下臉的形狀，多角度設定圖把形狀交給 AI，生成影片時再拿設定圖當角色參考。',
    steps: [
      { no: '01', name: '建立 3D 模型', body: '以照片為準建立人物的 3D 模型，放進照片的相機視角疊合，逐點量測五官與輪廓的誤差。' },
      { no: '02', name: '做多角度設定圖', body: '從 3D 模型算出正面、四分之三側與正側面，再以模型圖做圖生圖，每個角度都有形狀依據。' },
      { no: '03', name: '生成影片', body: '把多角度設定圖交給影片模型當角色參考。角色轉頭、側身時，臉的形狀不必交給 AI 猜。' },
    ],

    fitTitle: '以照片為準，建立 3D 模型',
    fitIntro:
      '3D 模型放進照片的相機視角之後，就能和照片直接疊合比對：五官的特徵點、臉的外輪廓逐一量測，誤差以瞳距的百分比計算。對齊的同時，也推算出照片拍攝時的頭部角度與鏡頭焦距。',
    /** 四格：照片、3D 模型、疊合、特徵點（順序對應 view 的圖片） */
    fitPanels: [
      { label: '照片', alt: '作為依據的正面照片：黑色短髮、穿白色 T 恤的年輕女性' },
      { label: '3D 模型', alt: '依照片建立的 3D 頭部模型，以照片的相機視角算出的白模' },
      { label: '疊合 50%', alt: '照片與 3D 模型各以半透明疊在一起，五官的位置重合' },
      { label: '特徵點對照', alt: '臉上標出數百個特徵點，綠點是照片、紅點是 3D 模型，兩色幾乎重合；下顎畫出臉部輪廓線' },
    ],
    fitNote: '3D 模型以照片的相機視角算圖。特徵點對照：綠點是照片、紅點是 3D 模型。',
    fitFacts: {
      landmark: '特徵點誤差',
      contour: '輪廓誤差',
      basis: '誤差以瞳距為 100% 計算。',
      camera: '推算的拍攝條件',
      yaw: '頭轉',
      pitch: '俯仰',
      focal: '焦距約',
    },

    sheetTitle: '用模型做多角度設定圖',
    sheetIntro:
      '同一個角色，各做一組正面、四分之三側與正側面的設定圖：一組不用 3D 模型直接生成，一組先從 3D 模型算出各個角度，再以模型圖做圖生圖。正面看起來差不多，差別出在側面。',
    /** 兩組設定圖：不用模型、用模型（順序對應 view 的圖片） */
    sheets: [
      { label: '不用 3D 模型', alt: '不用 3D 模型生成的設定圖：同一位黑色短髮女性的正面、四分之三側與朝右的正側面' },
      { label: '用 3D 模型做圖生圖', alt: '以 3D 模型的算圖做圖生圖的設定圖：正面、四分之三側與朝左的正側面' },
    ],

    measureTitle: '實測：側臉輪廓差了多少',
    measureIntro: '把兩組設定圖的正側面輪廓描出來，和 3D 模型的側面輪廓對齊後量測。',
    chartAlt:
      '3D 模型的側面算圖上疊著三條側臉輪廓線：橘線是 3D 模型、綠線是用 3D 模型的設定圖、藍線是不用 3D 模型的設定圖。藍線在鼻尖與嘴唇處明顯往內縮',
    legend: { model: '3D 模型', with: '用 3D 模型', without: '不用 3D 模型' },
    rms: '平均偏差',
    rmsNote: '鼻根到下巴底整條輪廓與模型的垂直距離，取均方根。',
    pointsTitle: '各部位與模型的距離',
    pointsHead: '部位',
    points: ['鼻尖', '上唇', '下唇', '下巴'],
    signNote: '＋ 是比模型凸出，− 是比模型內縮。',
    noseTitle: '鼻根到鼻尖的長度',
    noseNote: '占鼻根到下巴底的比例；小字是比模型短了多少。',
    findings: (
      /** @type {string} */ noseWithout,
      /** @type {string} */ lipsWithout,
      /** @type {string} */ rmsCut,
      /** @type {string} */ noseWith,
    ) => [
      `不用 3D 模型的設定圖，側面的鼻子比模型短了約 ${noseWithout} mm，上唇與下唇也內縮了 ${lipsWithout} mm：正面看是同一個人，轉到側面，輪廓就明顯變了形。`,
      `以 3D 模型做圖生圖之後，整條輪廓的平均偏差少了約 ${rmsCut}%，鼻子的差距也從 ${noseWithout} mm 縮到 ${noseWith} mm。`,
    ],
    whyTitle: '為什麼側臉會走樣',
    why: [
      '圖像模型最熟悉的是正面的臉。一張正面圖裡沒有鼻樑高度、嘴唇與下巴前後位置這些深度資訊，轉到側面時只能由模型自己補，補得不對，就是上面量到的鼻子變短、嘴唇內縮。',
      '3D 模型先把形狀定下來：每個角度都從同一個模型算出，AI 主要補上膚質、頭髮與光線。之後每一場戲、每一次生成，都回到同一組角色資產。',
    ],

    videoTitle: '用設定圖生成影片',
    videoIntro:
      '把以 3D 模型做出的多角度設定圖交給影片模型當角色參考，生成一段 12 秒的轉頭測試：角色先轉向畫面右側、再轉向左側，接著轉成正側面，最後回到正面。角度一路在變，臉的形狀沒有跟著走樣。',
    videoName: '角色資產示範：以多角度設定圖生成的轉頭測試',
    videoCaption: '12 秒、無聲。燈光固定，只有角色在動，方便比對各個角度的臉。',

    processTitle: '在製作流程裡的位置',
    servicesLink: '服務總覽',
    ctaTitle: '角色要撐起整部片？',
    ctaLead: '告訴我們用途、集數與角色設定。需要在多個鏡頭、多集之間維持同一張臉的角色，我們會先建立角色資產，再進入生成。',
    ctaSecondary: '商業影片洽詢',
  },

  /** 影片需求單產生器（/tools/brief/）。題目與選項在 data/brief.mjs；doc 是 Word 檔裡的字串。
   *  這一區會整包交給瀏覽器（JSON），所以不能放函式；{done}、{total}、{kind} 是瀏覽器替換的佔位字 */
  brief: {
    title: '影片製作需求單產生器',
    seoTitle: '影片製作需求單產生器｜按鈕選完，直接下載 Word',
    description:
      '委託影片製作前，用按鈕選出用途、平台、片長、預算與時程，選完直接下載 Word 需求單。商業影片與短劇都適用，可以內部簽核，也可以交給任何製作公司報價。免費、不用註冊。',
    meta: ['免費', '不用註冊', 'Word 檔下載'],
    lead: '用按鈕選出影片的用途、平台、片長與預算，選完直接下載 Word 需求單。文件不指定製作公司，可以拿去內部簽核，也可以同時交給幾家製作公司報價。',
    builderTitle: '選擇條件',
    kindLegend: '要製作什麼？',
    single: '單選',
    multi: '可複選',
    previewTitle: '文件預覽',
    progress: '已選 {done}／{total} 題',
    empty: '—',
    download: '下載 Word 需求單',
    mail: '寄給幻五映像',
    copy: '複製文字',
    copied: '已複製',
    copyFailed: '無法複製，請改用下載',
    reset: '清除選項',
    privacyNote: '選項只在你的瀏覽器裡處理，不會傳到任何伺服器。沒選的題目在 Word 裡留空白，下載後可以再補。',
    mailNote: 'Email 無法自動附上檔案，寄出前請附上下載的 Word 檔。',
    inAppNote: 'LINE、Facebook 等 App 的內建瀏覽器可能無法下載檔案。請改用 Safari 或 Chrome 開啟，或先用「複製文字」。',
    noscript: '點選與下載需要 JavaScript。也可以下載空白需求單，直接在 Word 裡填寫。',
    blankLead: '想直接在 Word 裡填寫，也可以下載空白版本：',
    blankLinks: { commercial: '空白需求單（商業影片）', series: '空白需求單（短劇與影集）' },
    mailSubject: '【需求單】{kind}',
    mailIntro: '以下是用影片需求單產生器整理的內容，Word 檔另附。',
    mailFields: ['姓名：', '公司或品牌：', '電話（選填）：'],
    howTitle: '怎麼用',
    how: [
      { label: '選類型', text: '商業影片或短劇與影集，題目會跟著換。' },
      { label: '點選項目', text: '每題都可以跳過；單選題再點一次就取消。' },
      { label: '下載 Word', text: '補上公司名稱、上線日期與參考連結，就能交給製作方。' },
    ],
    whyTitle: '需求單要寫什麼',
    why: [
      { label: '用途與受眾', text: '同一段畫面，做成社群廣告和展場影片的節奏完全不同。說清楚影片放在哪裡、給誰看，製作方才知道訊息要怎麼排。' },
      { label: '平台與畫面比例', text: '比例要在製作前決定。16:9 的畫面裁成 9:16 會切掉大半，所以要投放幾個平台，就先列出幾種比例。' },
      { label: '片長與版本', text: '30 秒內的短版和 1～3 分鐘的完整版，不是把長片剪短就好，每種長度的取捨都不同。需要幾種版本，一開始就列出來。' },
      { label: '腳本與素材', text: '有沒有腳本、能不能提供產品照與 Logo，決定前期要花多少時間。用到真人的肖像或聲音需要本人授權，越早確認越好。' },
      { label: '聲音與語言', text: '旁白、對白、配樂與字幕的語言會影響製作項目；要做多語言版本，也在這裡註明。' },
      { label: '集數與角色', text: '短劇的集數、單集長度與主要角色人數決定了工作量。以 AI 製作時，同一個畫面裡的角色越多，越難維持穩定。' },
      { label: '時程', text: '有固定上線日期的案子，日期決定了能做到什麼程度。還沒決定也沒關係，給一個大概的區間就好。' },
      { label: '預算', text: '給區間就好。製作方看到預算，才能提出對應的做法，而不是先報一個不一定合適的價格。' },
      { label: '公開與權利', text: '製作方能不能把成片放進作品集、短劇的權利怎麼安排，常常影響報價，最好一開始就講清楚。' },
    ],
    faqTitle: '常見問題',
    faq: [
      {
        q: '影片製作需求單要寫什麼？',
        a: '至少要有用途與受眾、投放平台與畫面比例、片長、上線時程與預算區間。腳本與素材、配音與字幕語言、製作方能否公開作品，也會影響報價與時程。這個產生器把這些項目做成按鈕，選完就是一份需求單。',
      },
      {
        q: '還沒有腳本，可以委託製作嗎？',
        a: '可以。在「腳本」一題選「需要從企劃開始」，製作方就會從企劃與腳本開始報價。只有初步想法的話，寫在 Word 的「其他說明」就好。',
      },
      { q: '預算還不確定怎麼辦？', a: '選「還沒決定」，或先選一個大概的區間。區間是讓製作方提出合適做法的參考，不是最後的報價。' },
      {
        q: '這份需求單可以拿去給其他製作公司嗎？',
        a: '可以。文件不指定製作公司，最後還有「製作方回覆」欄，可以同時發給幾家製作公司，比較報價與做法。',
      },
      {
        q: '選的內容會被儲存或傳出去嗎？',
        a: '不會。選項只在你的瀏覽器裡處理，Word 檔也是在瀏覽器裡產生，本站收不到任何資料。重新整理頁面後，選項就會清空。',
      },
      { q: '下載的檔案要用什麼軟體開啟？', a: '下載的是 Word 格式（.docx），可以用 Microsoft Word、Pages 或 Google 文件開啟與編輯。' },
    ],
    doc: {
      title: { commercial: '影片製作需求單', series: '短劇製作需求單' },
      filename: { commercial: '影片製作需求單', series: '短劇製作需求單' },
      blank: '空白',
      created: '建立日期：',
      kind: '類型',
      hint: '可選：',
      joiner: '、',
      basicTitle: '基本資料',
      basicFields: ['公司或品牌', '聯絡人', 'Email', '電話'],
      overviewTitle: '專案概要',
      moreTitle: '請補充',
      moreFields: {
        commercial: ['品牌或產品名稱', '最想讓觀眾記住的一件事', '希望上線日期', '參考影片連結', '其他說明'],
        series: ['作品名稱（暫定）', '故事概要', '希望上線日期', '參考作品連結', '其他說明'],
      },
      vendorTitle: '製作方回覆',
      vendorNote: '以下由製作方填寫。',
      vendorFields: ['報價', '時程', '建議做法', '備註'],
      footer: '以幻五映像影片需求單產生器製作',
    },
  },

  /** AI 影片製作外包（/ai-video-production/）：外包前要知道的事。費用、時程與條款跟 data/services.mjs 的常見問題一致，改一邊要同步另一邊 */
  outsourcing: {
    title: 'AI 影片製作外包',
    seoTitle: 'AI 影片製作外包：流程、費用、交期與著作權',
    description:
      '把 AI 廣告、MV 或短劇外包之前要知道的事：哪些影片適合用 AI 做、外包流程、費用與交期、著作權與 AI 標示，以及怎麼挑選 AI 影片製作團隊。幻五映像的 30 秒社群廣告 NT$8,000 起（未稅）。',
    meta: ['30 秒社群廣告 NT$8,000 起（未稅）', '可開發票', '可用日文溝通'],
    lead: '把影片外包給 AI 製作團隊，省下的是搭景、拍攝與演員的成本；腳本、角色設定與每一格畫面的取捨，仍然要有人負責。這一頁整理外包前要知道的事：哪些影片適合用 AI 做、流程怎麼走、費用與交期怎麼算、成片的權利歸誰，以及怎麼挑選製作團隊。',

    fitTitle: '適合外包給 AI 團隊的影片',
    fit: [
      { label: '社群與數位廣告', text: '15 到 60 秒的投放素材。同一套角色與場景，可以交付 16:9、9:16、1:1 等比例與不同秒數的版本。' },
      {
        label: '品牌形象片與品牌動畫',
        text: '用一個故事講清楚品牌是誰。角色與場景先做設定，整支片的風格從頭到尾一致，例如為亞昕集團製作的品牌動畫《六隻小豬超級英雄蓋新家》。',
      },
      { label: '產品 PV、展覽與活動宣傳', text: '不必搭景，也不受拍攝地點限制。可以全部用 AI 生成，也可以搭配客戶提供的實拍畫面與既有素材。' },
      { label: '音樂 MV', text: '從歌曲到畫面一次完成，可以用客戶的歌，也可以連配樂一起製作。' },
      {
        label: '平台短劇與影集',
        text: '連續劇的關鍵是讓角色從第一集撐到最後一集。為金魚短劇 KIMHIT 製作的兩部短劇各 30 集，一部約一個月完成。',
      },
      { label: '主題曲 MV 與預告片', text: '短劇或 IP 的宣傳素材可以單獨委託，例如《如果我們沒有分開》的同名主題曲 MV。' },
    ],
    /** 「商業影片製作」「短劇與影集」兩個服務頁的連結夾在中間 */
    fitMore: { before: '各類型的交付內容與常見問題，見', and: '與', after: '服務頁。' },

    limitsTitle: '要先討論，或目前不建議的情況',
    /** link：'previs' 時在說明後面加 3D 動態預演頁的連結（文字是 process.link） */
    limits: [
      {
        label: '三人以上同框',
        text: '畫面穩定性會急速下降，也會大幅增加成本。複雜的動作與走位，會先用輕量 3D 模型做動態預演，再交給 AI 生成。',
        link: 'previs',
      },
      { label: '產品上的小字', text: '產品外型與 Logo 能正確呈現，比較困難的是產品上極小的文字。', link: '' },
      { label: '真人的肖像與聲音', text: '代言人入鏡需要肖像授權，聲音克隆需要本人的書面同意；擬真名人的案子不接。', link: '' },
      { label: '台語配音', text: '目前還比較困難，暫時不建議製作。', link: '' },
    ],

    compareTitle: '自己做、找接案者，還是外包給製作團隊',
    compareLead: '三種做法各有適合的情況，差別在影片的用途與數量，以及品質與授權的風險由誰承擔。',
    compareHead: { way: '做法', fit: '適合', watch: '要注意' },
    compare: [
      {
        way: '公司內部自己做',
        fit: '需要大量、快速更新的社群素材，風格要求不高。',
        watch: '工具訂閱與學習要花時間；角色一致性、素材授權與平台的 AI 標示規定，都要自己把關。',
      },
      {
        way: '找個人接案者',
        fit: '單支、規格明確、預算有限的影片。',
        watch: '作品水準因人而異；合約、發票與成片權利要個別確認。系列廣告或連續劇的角色一致性比較難維持。',
      },
      {
        way: '外包給製作團隊',
        fit: '要投放的廣告、品牌形象片、MV、連續短劇，或需要從企劃與腳本開始的案子。',
        watch: '費用比個人接案高；開工前要確認修改規則、權利範圍與交付規格。',
      },
    ],
    /** 「AI 影片課程與企業內訓」服務頁的連結夾在中間 */
    trainingNote: { before: '想讓團隊自己做，可以參考', after: '。' },

    stepsTitle: '外包流程',
    stepsLead: '腳本與角色設定在生成之前就先確認，後面的修改才會少。',
    /** link：brief（需求單產生器）、script、design（方法頁），空字串不加連結；文字在 stepLinks */
    steps: [
      {
        label: '提出需求',
        text: '說明用途、受眾、投放平台與比例、片長、上線日期與預算區間；有產品照、Logo 或參考影片更好。',
        link: 'brief',
      },
      {
        label: '報價與時程',
        text: '依用途、片長與規格提供報價與時程。付款是頭款 50%、尾款 50%，耗時數月的大型案子通常分三期。',
        link: '',
      },
      { label: '確認腳本與分鏡', text: '先把故事寫好，確認每一格要拍什麼。已經有腳本或分鏡的話，從這一步接手。', link: 'script' },
      { label: '確認角色與場景設定', text: '開始生成前，先鎖定角色設定表與場景美術，整部片都用同一套設定。', link: 'design' },
      {
        label: '生成、剪輯與修改',
        text: '每一格畫面由導演挑選、重生成與調整，再剪輯、配樂、上字幕。完稿後修改的畫面，合計不超過全片長度的 20%。',
        link: '',
      },
      {
        label: '交付',
        text: '依投放平台交付比例與規格：社群用影片 720p，大型螢幕可以放大到 2K 或 4K（2K 以上另計）。成片的權利在交付後轉讓。',
        link: '',
      },
    ],
    stepLinks: { brief: '用需求單產生器整理', script: '腳本與分鏡的做法', design: '角色設定的做法' },

    priceTitle: '費用與交期',
    priceLead: '以下是常見規格的參考。實際報價依用途、片長與規格而定，洽詢時會提供報價與時程。',
    priceHead: { item: '項目', price: '費用', time: '時程' },
    prices: [
      { item: '30 秒左右的社群廣告', price: 'NT$8,000 起（未稅），含 AI 配音、配樂與字卡剪輯', time: '急件最快 2 個工作天' },
      { item: '60 秒形象廣告', price: '依用途報價', time: '急件約 5 個工作天' },
      { item: '3～4 分鐘的 MV', price: '依用途報價', time: '通常至少兩個月' },
      { item: '平台短劇（30 集）', price: '整部以一個專案報價', time: '約一個月' },
    ],
    priceNote: '急件時程不含腳本確認的時間；不趕的話，大約是急件的 1.5 倍。',
    extrasTitle: '另外計費的項目',
    extras: [
      '急件：加價 10～20%',
      '畫面放大到 2K 以上（大型螢幕用）：另計',
      '聲音克隆：NT$5,000～10,000',
      '完稿後修改的畫面超過全片長度 20%：超過的部分另計',
      '成片不放進作品集（買斷）：加價 20%',
    ],

    rightsTitle: '著作權、授權與 AI 標示',
    rights: [
      {
        label: '成片的著作權',
        text: '成片中屬於幻五的著作財產權，交付後全部轉讓給客戶；轉讓範圍是成片，不含專案檔與製作過程的素材。幻五保留把作品放進作品集的權利，不希望公開可以買斷。',
      },
      {
        label: '配樂與語音',
        text: '配樂用 Suno 製作，AI 語音用 VoAI 與 ElevenLabs，都以可商用的付費方案製作。用到的 AI 工具與音樂來源，交付時一併說明。',
      },
      {
        label: 'AI 標示',
        text: '依各平台的規定。YouTube 要求擬真、可能被誤認為實拍的 AI 內容要標示；Meta 偵測到 AI 生成的內容會標上「AI 資訊」。平台規定常有更新，投放前可以先討論個別情況。',
      },
    ],

    checklistTitle: '怎麼挑選 AI 影片製作團隊',
    checklist: [
      {
        label: '同一個角色，換了鏡頭還是同一個人嗎？',
        text: '單張畫面好看不難，難的是連續性。看作品時，留意角色的臉、服裝與場景，在不同鏡頭、不同集數之間是否一致。',
      },
      { label: '腳本誰寫、分鏡誰確認？', text: '問清楚從企劃到分鏡由誰負責，以及客戶要在哪些環節確認。' },
      { label: '配樂、語音與素材可以商用嗎？', text: '確認用的是可商用的付費方案，以及交付時能不能說明用到哪些工具與音樂來源。' },
      { label: '修改怎麼算？', text: '以輪數還是以長度計算、超過之後怎麼報價，在開工前講清楚。' },
      { label: '成片的權利歸誰？', text: '著作財產權是否轉讓、包不包含專案檔、製作方能不能放進作品集，最好寫進合約。' },
      { label: '有沒有可以公開的委託案例？', text: '看對方做過哪些類似用途的委託案，以及能不能說出客戶或平台的名字。' },
    ],

    casesTitle: '委託案例',
    casesAll: '全部作品',

    faqTitle: '常見問題',
    faq: [
      {
        q: 'AI 影片外包要準備什麼？',
        a: '至少要有用途與受眾、投放平台與畫面比例、片長、上線日期與預算區間。能提供產品照、Logo 或參考影片更好。用影片製作需求單產生器點選，就能整理成一份 Word 需求單。',
      },
      { q: '只有想法、還沒有腳本，可以外包嗎？', a: '可以，從企劃與腳本開始製作。已經有腳本或分鏡的話，也可以從設定與生成接手。' },
      {
        q: 'AI 影片外包費用多少？',
        a: '30 秒左右的社群廣告 NT$8,000 起（未稅），已包含 AI 配音、配樂與字卡剪輯。平台短劇整部以一個專案報價，依集數、單集長度與是否包含劇本開發而定。急件、2K 以上畫面、聲音克隆與買斷另外計費。',
      },
      {
        q: 'AI 影片外包要多久？',
        a: '以急件、不含腳本確認的時間計算：30 秒廣告最快 2 個工作天，60 秒形象廣告約 5 個工作天。3～4 分鐘的 MV 通常至少兩個月，30 集平台短劇約一個月。',
      },
      {
        q: '外包的 AI 影片可以商用嗎？成片的權利歸誰？',
        a: '可以商用。配樂與 AI 語音都以可商用的付費方案製作；成片中屬於幻五的著作財產權，交付後轉讓給客戶，不含專案檔與製作素材。用到真人的肖像或聲音時，需要本人的授權。',
      },
      { q: '可以修改幾次？', a: '修改不以輪數計算，而是看長度：完稿後修改的畫面，合計不超過全片長度的 20%，超過的部分另外報價。' },
      { q: '付款方式？可以開發票嗎？', a: '頭款 50%、尾款 50%；耗時數月的大型案子通常分三期。發票由本公司依法開立。' },
      { q: '日本客戶可以委託嗎？', a: '可以。可以用日文線上開會，也可以用日圓報價。' },
    ],

    /** Service schema 的 serviceType 與起價的說明 */
    schemaServiceType: 'AI 影片製作外包',
    offerDescription: '30 秒左右的社群廣告（含 AI 配音、配樂與字卡剪輯）',
  },
};
