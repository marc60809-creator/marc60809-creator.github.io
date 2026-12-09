import { STORE_INFO, WEEKLY_UPDATES } from './data.js';

// ============================================================================
// 1. LIVING-ROOM CORNER THEATER DATA (首頁可點擊暖居小劇場)
// ============================================================================
const THEATER_SCENES = [
  {
    id: 'scarf',
    chip: '🧣 紅圍巾',
    code: 'COZY DETAIL · 01',
    title: '布丁狗的冬天紅圍巾',
    subtitle: '出門挑選物前一定要圍好的幸運色',
    thumb: 'assets/weekly/week-05-snow-village.jpg',
    dialogues: [
      {
        speaker: 'purin',
        name: '布丁狗',
        text: '馬克你看！圍上這條紅圍巾，我是不是比焦糖布丁還要軟綿綿？',
      },
      {
        speaker: 'marc',
        name: 'Marc 馬克',
        text: '你圍起來脖子都快不見啦，不過今天去雪國小鎮散步剛剛好暖和。',
      },
    ],
    ctaLabel: '去 3D 畫廊看更多季節插畫 ↓',
    ctaAction: { type: 'scene', scene: 'gallery' },
  },
  {
    id: 'coffee',
    chip: '☕ 手沖咖啡',
    code: 'MORNING RITUAL · 02',
    title: '沙漏壺的早晨慢手沖',
    subtitle: '88°C 熱水繞三圈，屋子裡都是堅果與焦糖香',
    thumb: 'assets/weekly/week-02-fuji-houtou.jpg',
    dialogues: [
      {
        speaker: 'marc',
        name: 'Marc 馬克',
        text: '早安～手沖咖啡要慢慢悶蒸 30 秒，急不得，就像挑家具一樣。',
      },
      {
        speaker: 'purin',
        name: '布丁狗',
        text: '那我在旁邊慢慢等我的熱牛奶跟焦糖布丁，這也叫北歐慢活對吧？',
      },
    ],
    ctaLabel: '走進 3D 原木餐桌喝一杯 ↓',
    ctaAction: { type: 'scene', scene: 'dining', mood: 22 },
  },
  {
    id: 'chair',
    chip: '🪑 Y字單椅',
    code: 'NORDIC CLASSIC · 03',
    title: '蒸氣彎曲橡木 Y 字單椅',
    subtitle: '能陪你坐 50 年的手工紙繩經典單椅',
    thumb: 'assets/weekly/week-03-fuji-autumn.jpg',
    dialogues: [
      {
        speaker: 'purin',
        name: '布丁狗',
        text: '這張木頭椅子看起來硬硬的，結果一坐下去紙繩超有彈性，根本午睡寶座！',
      },
      {
        speaker: 'marc',
        name: 'Marc 馬克',
        text: '那是丹麥設計的弧形靠背，越坐會越貼合身形——但你先把我的位子還來啦。',
      },
    ],
    ctaLabel: '翻開《馬克的暖居圖鑑》讀故事 ↓',
    ctaAction: { type: 'scroll', target: '#nordic-guide', guideId: 'wishbone' },
  },
  {
    id: 'lamp',
    chip: '💡 暖光吊燈',
    code: 'HYGGE LIGHTING · 04',
    title: '三層防眩光北歐暖吊燈',
    subtitle: '任何角度都不刺眼，把餐桌染成焦糖奶泡色',
    thumb: 'assets/weekly/week-01-yokohama-night.jpg',
    dialogues: [
      {
        speaker: 'marc',
        name: 'Marc 馬克',
        text: '北歐冬天日照短，所以他們把燈罩做成三層折射，讓燈光柔和地灑下來。',
      },
      {
        speaker: 'purin',
        name: '布丁狗',
        text: '難怪晚上開這盞燈，連桌上的吉伊卡哇杯子看起來都發亮了！',
      },
    ],
    ctaLabel: '體驗 3D 客廳暖夜光影 ↓',
    ctaAction: { type: 'scene', scene: 'dining', mood: 90 },
  },
  {
    id: 'cabinet',
    chip: '🧸 藏寶櫃',
    code: 'TREASURE CABINET · 05',
    title: '布丁狗的日本正版藏寶櫃',
    subtitle: '每一隻玩偶與保溫杯都是馬克親自挑臉的小收藏',
    thumb: 'assets/weekly/week-04-christmas-market.jpg',
    dialogues: [
      {
        speaker: 'purin',
        name: '布丁狗',
        text: '櫃子裡有剛到台灣的 FuRyu 掛件跟吉伊保溫杯，每一隻臉我都幫大家檢查過超端正！',
      },
      {
        speaker: 'marc',
        name: 'Marc 馬克',
        text: '歡迎隨時打開藏寶櫃逛逛，沒買也沒關係，來摸摸布丁狗頭就很開心。',
      },
    ],
    ctaLabel: '去布丁狗的藏寶櫃逛逛（日本正版挑臉選物）↗',
    ctaAction: { type: 'external', url: STORE_INFO.storeUrl },
  },
];

// ============================================================================
// 2. DAILY HYGGE FORTUNE DRAW DATA (今日暖居靈感籤)
// ============================================================================
const DAILY_FORTUNES = [
  {
    id: 'f1',
    rank: '焦糖大吉 · 100% 鬆軟',
    title: '暖光散步 × 甜滋滋收穫日',
    activity: '今天布丁狗陪你買一份熱騰騰的小點心，在傍晚暖燈下慢慢散步 15 分鐘。',
    quote: '「不必急著把所有事都做完，像剛出爐的布丁一樣，留一點時間給自己定型與發光。」',
    luckyItem: '層疊暖光吊燈',
    luckyColorName: '焦糖金',
    luckyColorHex: '#D8A648',
    artSrc: WEEKLY_UPDATES[0].src,
    artLabel: 'WEEK 01 · YOKOHAMA NIGHT',
  },
  {
    id: 'f2',
    rank: '暖陽上吉 · 療癒滿格',
    title: '窗邊慢煮 × 暖胃充電日',
    activity: '今天布丁狗陪你泡一杯溫熱飲品，盯著窗外發呆 5 分鐘，讓思緒重新歸零。',
    quote: '「好好吃一頓熱呼呼的飯，就是把生活重新整理乾淨最溫柔的開始。」',
    luckyItem: '原木實木餐桌',
    luckyColorName: '溫潤橡木',
    luckyColorHex: '#C59A6B',
    artSrc: WEEKLY_UPDATES[1].src,
    artLabel: 'WEEK 02 · MT. FUJI COZY POT',
  },
  {
    id: 'f3',
    rank: '楓紅吉 · 靈感降落',
    title: '拾起日常小美好的漫步日',
    activity: '今天布丁狗陪你換一條平常沒走過的巷子，順手拍下一個讓你會心一笑的角落。',
    quote: '「好的設計與好運氣都藏在細節裡，放慢半拍，你就會剛好撞見它們。」',
    luckyItem: '沙漏手沖咖啡壺',
    luckyColorName: '秋日楓糖',
    luckyColorHex: '#C96D45',
    artSrc: WEEKLY_UPDATES[2].src,
    artLabel: 'WEEK 03 · AUTUMN WALK',
  },
  {
    id: 'f4',
    rank: '星願特吉 · 好事成雙',
    title: '閃亮小驚喜正在路上',
    activity: '今天布丁狗陪你寫下一個小小願望，並整理書桌一角，幫好運騰出降落的位置。',
    quote: '「當你把空間收拾成自己喜歡的樣子，喜歡的人事物就會順著光走進來。」',
    luckyItem: '聖誕許願樹吊飾',
    luckyColorName: '冬夜香檳金',
    luckyColorHex: '#AA9249',
    artSrc: WEEKLY_UPDATES[3].src,
    artLabel: 'WEEK 04 · CHRISTMAS MARKET',
  },
  {
    id: 'f5',
    rank: '雪白暖吉 · 溫柔防護',
    title: '紅圍巾包覆的安心小日子',
    activity: '今天布丁狗陪你早點關掉刺眼白光、打開暖色小燈，聽一首輕柔黑膠音樂。',
    quote: '「世界有點吵的時候，就把自己包進柔軟的針織與暖光裡，慢慢呼吸就好。」',
    luckyItem: 'Hygge 針織紅圍巾',
    luckyColorName: '莓果紅',
    luckyColorHex: '#C45353',
    artSrc: WEEKLY_UPDATES[4].src,
    artLabel: 'WEEK 05 · SNOW TOWN',
  },
  {
    id: 'f6',
    rank: '滿分大吉 · 歡聚能量',
    title: '把可愛分享給懂你的人',
    activity: '今天布丁狗陪你傳一則「最近好嗎？」給好久不見的朋友，或到 Threads 聊聊天！',
    quote: '「一個小小的分享，可能會成為某個人今天嘴角上揚的唯一理由。」',
    luckyItem: 'Y 字橡木單椅',
    luckyColorName: '奶油燕麥',
    luckyColorHex: '#E5D5B7',
    artSrc: WEEKLY_UPDATES[5].src,
    artLabel: 'WEEK 06 · COZY 4-PANEL',
  },
  {
    id: 'f7',
    rank: '墨鏡超吉 · 帥氣通關',
    title: '煩惱自動彈開的酷酷布丁日',
    activity: '今天布丁狗陪你戴上心靈墨鏡，對無關緊要的小焦慮微笑揮手說 Bye-Bye！',
    quote: '「真正鬆弛的大人，是把日常過得可愛，對壓力保持一點點酷酷的距離。」',
    luckyItem: '經典圓框墨鏡',
    luckyColorName: '深焙咖啡',
    luckyColorHex: '#5E432C',
    artSrc: WEEKLY_UPDATES[6].src,
    artLabel: 'WEEK 07 · COOL PEEK',
  },
  {
    id: 'f8',
    rank: '偷看小吉 · 可愛必勝',
    title: '偷偷犒賞自己的微甜時刻',
    activity: '今天布丁狗從門邊偷看你有沒有乖乖喝水——快用最可愛的杯子補滿元氣吧！',
    quote: '「不用等到什麼大節日，今天認真生活的你，就已經值得一份微甜的小獎勵。」',
    luckyItem: '吉伊卡哇保溫杯',
    luckyColorName: '布丁奶油黃',
    luckyColorHex: '#F3D26B',
    artSrc: WEEKLY_UPDATES[7].src,
    artLabel: 'WEEK 08 · SIDE EYE PEEK',
  },
];

// ============================================================================
// 3. NORDIC LIFESTYLE OBJECT QUIZ DATA (測測你是哪一款北歐生活小物)
// ============================================================================
const QUIZ_QUESTIONS = [
  {
    q: 'Q1. 難得不用趕時間的週末早晨，陽光剛照進窗邊，你最想先做什麼？',
    options: [
      { label: '慢條斯理手沖一杯咖啡或熱茶，享受香氣散開', type: 'chemex' },
      { label: '賴在柔軟毯子裡翻身再多睡 15 分鐘', type: 'blanket' },
      { label: '拉開窗簾、調整室內燈光，放一張溫暖的黑膠唱片', type: 'lamp' },
      { label: '坐在最喜歡的木頭單椅上看書，或陪布丁狗發呆', type: 'chair' },
    ],
  },
  {
    q: 'Q2. 走進馬克與布丁狗的暖居客廳，你第一眼會被哪個角落吸引？',
    options: [
      { label: '線條優雅、坐起來穩重又溫柔的 Y 字實木單椅', type: 'chair' },
      { label: '灑下焦糖色暖光、完全不刺眼的層疊設計吊燈', type: 'lamp' },
      { label: '擺著玻璃手沖壺與原木杯墊的晨光吧台', type: 'chemex' },
      { label: '堆著布丁狗抱枕與針織毛毯的懶人地毯區', type: 'blanket' },
    ],
  },
  {
    q: 'Q3. 布丁狗從日本藏寶櫃抱出四個小禮物，你最想收下哪一份？',
    options: [
      { label: '能陪伴自己用上好幾年的經典木質生活小物', type: 'chair' },
      { label: '讓房間瞬間變身北歐咖啡廳的溫柔氛圍夜燈', type: 'lamp' },
      { label: '每天都能用上的高質感保溫杯與手沖小道具', type: 'chemex' },
      { label: '軟呼呼、一看就讓人融化的正版挑臉布丁狗掛件', type: 'blanket' },
    ],
  },
];

const QUIZ_RESULTS = {
  chair: {
    id: 'chair',
    badge: 'NORDIC OBJECT · 01',
    name: 'CH24 溫潤橡木 Y 字單椅',
    tagline: '溫柔可靠・越相處越合拍的長久系靈魂',
    desc: '你就像北歐最經典的 Wishbone Chair，外表簡約耐看、內在穩定有支撐力。朋友累的時候總喜歡找你聊聊天，因為跟你在一起就像坐進一張量身訂做的木椅，不必逞強就能完全放鬆。',
    purinNote: '布丁狗悄悄話：「你就像馬克最寶貝的那張橡木單椅，每次靠在你身邊都特別安心！」',
    tags: ['#溫柔可靠派', '#永續慢哲學', '#經典耐看'],
    artSrc: WEEKLY_UPDATES[1].src,
    colorHex: '#B68452',
  },
  lamp: {
    id: 'lamp',
    badge: 'NORDIC OBJECT · 02',
    name: 'PH 5 層疊暖光吊燈',
    tagline: '氛圍營造家・默默點亮身邊每個人的暖光系',
    desc: '你擁有北歐設計大師般的細膩雷達，很懂得照顧周圍人的感受。你不像刺眼的大白燈那樣張揚，而是像三層折射後的焦糖暖光，只要有你在場，氣氛就會變得溫柔又有質感。',
    purinNote: '布丁狗悄悄話：「有你在的地方永遠暖洋洋的，連拍照都不用套濾鏡呢！」',
    tags: ['#氛圍治癒家', '#細節美學控', '#溫柔反光板'],
    artSrc: WEEKLY_UPDATES[0].src,
    colorHex: '#C9973E',
  },
  chemex: {
    id: 'chemex',
    badge: 'NORDIC OBJECT · 03',
    name: 'Chemex 沙漏手沖咖啡壺',
    tagline: '慢活儀式控・在日常小事裡找到純粹快樂',
    desc: '你懂得欣賞「不插電的美好」——比起一味追求快，你更享受把一件小事慢慢做好的過程。無論是挑一個可愛的杯子，還是安排一場週末散步，你總能把平凡的日子過成畫報。',
    purinNote: '布丁狗悄悄話：「跟你一起過日子一定超有儀式感，記得幫我留一杯熱牛奶喔！」',
    tags: ['#慢活細節控', '#早晨儀式感', '#質感生活家'],
    artSrc: WEEKLY_UPDATES[2].src,
    colorHex: '#A66F42',
  },
  blanket: {
    id: 'blanket',
    badge: 'NORDIC OBJECT · 04',
    name: 'Hygge 焦糖針織抱枕毯',
    tagline: '鬆軟療癒系・走到哪裡都自帶幸福磁場',
    desc: '你是大家公認的「心靈充電器」！你天生懂得享受當下的柔軟與甜美，也總能用最真誠可愛的反應融化身邊的人。和你一起窩在沙發上吃甜點，就是北歐人說的最頂級 Hygge 幸福感。',
    purinNote: '布丁狗悄悄話：「我們根本是同類！今天一起裹著毯子吃焦糖布丁吧🍮」',
    tags: ['#鬆軟療癒系', '#可愛即正義', '#Hygge 幸福擔當'],
    artSrc: WEEKLY_UPDATES[4].src,
    colorHex: '#C75E5E',
  },
};

// ============================================================================
// 4. MARC'S NORDIC LIVING GUIDE DATA (馬克的暖居圖鑑)
// ============================================================================
const NORDIC_GUIDE_ITEMS = [
  {
    id: 'wishbone',
    no: 'NO. 01',
    era: 'DENMARK · 1949',
    title: 'Y 字橡木單椅（CH24 Wishbone Chair）',
    shortDesc: '用蒸氣把一整根實木溫柔彎成弧形扶手，再用 120 公尺手工紙繩編出透氣坐墊。',
    story:
      '丹麥家具大師 Hans J. Wegner 觀察了中國明式圈椅的優雅線條，將它簡化成北歐人也能輕鬆擺進小客廳的輕盈單椅。最迷人的是那根「Y 字」背板——既支撐脊椎，又像一雙張開懷抱的小手臂。',
    purinReview: '布丁狗試坐報告：坐墊紙繩冬暖夏涼，圓弧扶手剛好可以靠著下巴打瞌睡（午睡指數 ★★★★★）。',
    sustainTip: '馬克的永續筆記：天然紙繩坐上 20 年磨損了也能重新編織，一張實木椅能陪伴三代人，真正減少快時尚家具浪費。',
    sceneLink: { scene: 'dining', mood: 28, label: '去 3D 原木客廳看看溫潤木質調 ↑' },
    svgType: 'wishbone',
  },
  {
    id: 'ph5',
    no: 'NO. 02',
    era: 'DENMARK · 1958',
    title: '層疊暖光吊燈（PH 5 Layered Pendant）',
    shortDesc: '為什麼北歐人家晚上不開刺眼日光燈？秘密就藏在這三層像貝殼一樣的燈罩裡。',
    story:
      '北歐的冬天下午三點就天黑，設計師 Poul Henningsen 花了十多年研究光線角度，創造出「無論你站著、坐著或抬頭看，都絕對看不到刺眼燈泡」的層疊燈罩，把光溫柔反射成焦糖般的暖色暈光。',
    purinReview: '布丁狗點燈筆記：在這盞燈下吃焦糖布丁跟擺拍吉伊卡哇，顏色暖得像在咖啡廳一樣！',
    sustainTip: '馬克的永續筆記：善用局部低色溫暖光取代整屋高瓦數白光，不只更省電，也讓睡前的身心自然安靜下來。',
    sceneLink: { scene: 'dining', mood: 92, label: '切換 3D 客廳「暖夜模式」感受暖光 ↑' },
    svgType: 'ph5',
  },
  {
    id: 'chemex',
    no: 'NO. 03',
    era: 'CLASSIC · 1941',
    title: '沙漏手沖咖啡壺（Chemex Carafe）',
    shortDesc: '化學家拿實驗室燒瓶繫上木頭領結，竟然誕生了被紐約 MoMA 收藏的早晨儀式。',
    story:
      '不需要任何插頭與塑膠零件，只用耐熱硼矽酸玻璃、兩片天然木護套與一條皮繩。搭配較厚的濾紙能濾掉雜味與過多油脂，沖出清澈甘甜的香氣，讓匆忙的早晨多出三分鐘屬於自己的空白。',
    purinReview: '布丁狗聞香筆記：每次看到馬克拿皮繩繫好木頭領結，我就知道早餐時間到啦♪',
    sustainTip: '馬克的永續筆記：沒有容易壞掉的電子零件，只要好好清洗就能用上一輩子，是極簡生活最棒的長壽好物。',
    sceneLink: { scene: 'office', mood: 52, label: '去 3D 辦公桌看療癒飲水日常 ↑' },
    svgType: 'chemex',
  },
  {
    id: 'oaktable',
    no: 'NO. 04',
    era: 'NORDIC CRAFT · TIMELESS',
    title: '圓角實木餐桌與天然亞麻（Solid Oak & Linen）',
    shortDesc: '北歐暖居的靈魂不是昂貴裝潢，而是願意讓生活痕跡慢慢留下來的天然材質。',
    story:
      '實木桌面會隨著陽光與雙手觸碰慢慢變深、變得更有光澤；天然亞麻桌旗則會越洗越柔軟。北歐美學把這些細微的使用痕跡叫做「Patina（時間包漿）」，代表這個家真的被好好生活過。',
    purinReview: '布丁狗餐桌筆記：圓圓的木桌角撞到也不怕痛，上面擺滿可愛水杯跟小玩偶就是最棒的風景！',
    sustainTip: '馬克的永續筆記：選擇可上蠟保養的實木與可自然分解的亞麻棉織品，用「好好愛惜一件好物」代替一直買新的。',
    sceneLink: { scene: 'gallery', mood: 30, label: '走進 3D 畫廊看原木與藝術空間 ↑' },
    svgType: 'oaktable',
  },
];

// ============================================================================
// SVG GENERATOR FOR NORDIC LIVING GUIDE (可愛 IP × 北歐線條插畫)
// ============================================================================
function renderGuideIllustrationSvg(type) {
  const purinHeadMini = (cx, cy, scale = 1) => `
    <g transform="translate(${cx}, ${cy}) scale(${scale})">
      <ellipse cx="-16" cy="2" rx="7" ry="11" transform="rotate(24 -16 2)" fill="#F5D77A" stroke="#7A5A32" stroke-width="2"/>
      <ellipse cx="16" cy="2" rx="7" ry="11" transform="rotate(-24 16 2)" fill="#F5D77A" stroke="#7A5A32" stroke-width="2"/>
      <ellipse cx="0" cy="4" rx="16" ry="13.5" fill="#FBE69A" stroke="#7A5A32" stroke-width="2"/>
      <ellipse cx="0" cy="-9" rx="10" ry="4.5" fill="#6E492D" stroke="#4D311C" stroke-width="1.6"/>
      <line x1="0" y1="-13.5" x2="0" y2="-16.5" stroke="#4D311C" stroke-width="2" stroke-linecap="round"/>
      <circle cx="-6" cy="2" r="1.7" fill="#4D311C"/>
      <circle cx="6" cy="2" r="1.7" fill="#4D311C"/>
      <path d="M -2.5 5.5 Q 0 7.8 2.5 5.5" fill="none" stroke="#4D311C" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="-10" cy="5.5" r="2.2" fill="#F29E9E" opacity="0.55"/>
      <circle cx="10" cy="5.5" r="2.2" fill="#F29E9E" opacity="0.55"/>
    </g>
  `;

  if (type === 'wishbone') {
    return `
      <svg viewBox="0 0 260 160" class="guide-svg" aria-hidden="true">
        <rect width="260" height="160" rx="16" fill="#FBF6EC"/>
        <circle cx="204" cy="44" r="34" fill="#F2E4C6" opacity="0.7"/>
        <ellipse cx="130" cy="136" rx="78" ry="10" fill="#E8DAC0"/>
        <!-- Wishbone Chair -->
        <g stroke="#8C6239" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M 88 134 L 94 94 L 166 94 L 172 134"/>
          <path d="M 102 128 L 105 95 M 158 128 L 155 95" stroke-width="2.4" opacity="0.7"/>
          <path d="M 90 92 C 88 54 102 36 130 36 C 158 36 172 54 170 92" stroke-width="4"/>
          <path d="M 130 92 L 130 62 M 130 62 L 116 42 M 130 62 L 144 42" stroke-width="3"/>
          <path d="M 92 94 L 168 94 L 162 102 L 98 102 Z" fill="#E6CFA3" stroke="#8C6239" stroke-width="2.4"/>
          <line x1="96" y1="115" x2="164" y2="115" stroke-width="2" opacity="0.7"/>
        </g>
        <!-- Pompompurin napping happily on the seat -->
        ${purinHeadMini(130, 80, 0.92)}
        <text x="16" y="26" fill="#AA9249" font-size="10" font-weight="700" letter-spacing="1.6">CH24 · WISHBONE</text>
      </svg>
    `;
  }
  if (type === 'ph5') {
    return `
      <svg viewBox="0 0 260 160" class="guide-svg" aria-hidden="true">
        <rect width="260" height="160" rx="16" fill="#FAF2E3"/>
        <!-- Soft warm glare-free glow cone -->
        <polygon points="88,76 172,76 218,154 42,154" fill="#F6D57E" opacity="0.34"/>
        <line x1="130" y1="0" x2="130" y2="30" stroke="#8C7634" stroke-width="2.6"/>
        <!-- PH5 Layered Shades -->
        <path d="M 98 44 Q 130 22 162 44 Z" fill="#FFFFFF" stroke="#8C7634" stroke-width="2.4"/>
        <path d="M 74 62 Q 130 32 186 62 Q 130 70 74 62 Z" fill="#FFFDF8" stroke="#8C7634" stroke-width="2.6"/>
        <path d="M 92 70 Q 130 56 168 70 Q 130 78 92 70 Z" fill="#E9C77B" stroke="#8C7634" stroke-width="2.2"/>
        <ellipse cx="130" cy="76" rx="22" ry="5" fill="#FFF3C4" stroke="#8C7634" stroke-width="1.8"/>
        <!-- Glowing sparkles -->
        <circle cx="78" cy="112" r="3" fill="#D4A645" opacity="0.6"/>
        <circle cx="188" cy="104" r="2.5" fill="#D4A645" opacity="0.6"/>
        <!-- Pompompurin admiring the warm light below -->
        ${purinHeadMini(130, 128, 0.95)}
        <text x="16" y="26" fill="#AA9249" font-size="10" font-weight="700" letter-spacing="1.6">PH 5 · GLARE-FREE</text>
      </svg>
    `;
  }
  if (type === 'chemex') {
    return `
      <svg viewBox="0 0 260 160" class="guide-svg" aria-hidden="true">
        <rect width="260" height="160" rx="16" fill="#FBF6EC"/>
        <ellipse cx="112" cy="138" rx="48" ry="8" fill="#E6D7BC"/>
        <!-- Aroma steam -->
        <path d="M 102 36 Q 96 26 104 18 M 114 34 Q 120 24 112 15 M 126 36 Q 120 26 128 18" fill="none" stroke="#C4A05A" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
        <!-- Chemex Glass Hourglass -->
        <path d="M 88 42 L 136 42 L 122 80 L 142 132 Q 112 140 82 132 L 102 80 Z" fill="#FFFFFF" fill-opacity="0.88" stroke="#7A5C3E" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Coffee brew inside bottom -->
        <path d="M 92 108 Q 112 114 132 108 L 140 130 Q 112 137 84 130 Z" fill="#8B5A2B" opacity="0.78"/>
        <!-- Iconic Wooden Collar + Leather Tie -->
        <path d="M 97 72 L 127 72 L 124 90 L 100 90 Z" fill="#C9965B" stroke="#7A5229" stroke-width="2.2"/>
        <line x1="99" y1="81" x2="125" y2="81" stroke="#6E4420" stroke-width="2.4"/>
        <circle cx="112" cy="81" r="3.6" fill="#D8A763" stroke="#6E4420" stroke-width="1.6"/>
        <!-- Caramel Pudding beside it + Purin peeking -->
        <path d="M 164 132 L 170 112 L 194 112 L 200 132 Z" fill="#F7DC79" stroke="#7A5A32" stroke-width="2"/>
        <path d="M 169 116 Q 182 122 195 116 L 194 112 L 170 112 Z" fill="#8B4E24"/>
        ${purinHeadMini(186, 86, 0.88)}
        <text x="16" y="26" fill="#AA9249" font-size="10" font-weight="700" letter-spacing="1.6">CHEMEX · 1941</text>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 260 160" class="guide-svg" aria-hidden="true">
      <rect width="260" height="160" rx="16" fill="#FBF6EC"/>
      <ellipse cx="130" cy="142" rx="92" ry="8" fill="#E6D7BC"/>
      <!-- Solid Oak Table -->
      <rect x="46" y="84" width="168" height="14" rx="6" fill="#D2A773" stroke="#855C32" stroke-width="2.5"/>
      <line x1="66" y1="98" x2="60" y2="140" stroke="#855C32" stroke-width="5" stroke-linecap="round"/>
      <line x1="194" y1="98" x2="200" y2="140" stroke="#855C32" stroke-width="5" stroke-linecap="round"/>
      <!-- Linen runner -->
      <rect x="108" y="84" width="44" height="22" rx="3" fill="#FFFDF8" stroke="#C5B08B" stroke-width="1.8"/>
      <!-- Cozy Mug on table -->
      <rect x="76" y="64" width="18" height="20" rx="4" fill="#F5C6D4" stroke="#855C32" stroke-width="2"/>
      <path d="M 94 69 Q 102 74 94 79" fill="none" stroke="#855C32" stroke-width="2"/>
      <!-- Pompompurin peeking warmly over the solid oak table -->
      ${purinHeadMini(130, 68, 0.96)}
      <!-- Leaf sprout symbol for sustainability -->
      <path d="M 184 78 Q 186 60 200 58 Q 198 76 184 78 Z" fill="#9CB380" stroke="#5A7243" stroke-width="1.8"/>
      <line x1="184" y1="84" x2="184" y2="74" stroke="#5A7243" stroke-width="2"/>
      <text x="16" y="26" fill="#AA9249" font-size="10" font-weight="700" letter-spacing="1.6">SOLID OAK · PATINA</text>
    </svg>
  `;
}

// ============================================================================
// SHARE CARD PNG GENERATOR (1080x1350 Threads/IG Ready Card)
// ============================================================================
function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const ch of text) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

async function downloadShareCardPng({ kicker, badge, title, body, subQuote, imgSrc, accentHex, filename }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');

  // Warm Nordic Cream Paper Background
  ctx.fillStyle = '#FAF6EE';
  ctx.fillRect(0, 0, 1080, 1350);

  // Inner Ochre-Gold Editorial Frame
  drawRoundedRect(ctx, 44, 44, 992, 1262, 42);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#AA9249';
  ctx.stroke();

  // Header Kicker
  ctx.fillStyle = '#AA9249';
  ctx.font = '700 24px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(kicker, 540, 114);

  // Badge Pill
  drawRoundedRect(ctx, 290, 140, 500, 56, 28);
  ctx.fillStyle = accentHex || '#AA9249';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 26px "Noto Sans TC", sans-serif';
  ctx.fillText(badge, 540, 177);

  // Load & draw illustration in matted museum box
  await new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const boxX = 115;
      const boxY = 230;
      const boxW = 850;
      const boxH = 540;
      ctx.save();
      drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 28);
      ctx.clip();
      const scale = Math.max(boxW / img.width, boxH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, boxX + (boxW - dw) / 2, boxY + (boxH - dh) / 2, dw, dh);
      ctx.restore();
      drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 28);
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(170,146,73,0.45)';
      ctx.stroke();
      resolve();
    };
    img.onerror = resolve;
    img.src = imgSrc;
  });

  // Main Result Title
  ctx.fillStyle = '#2F2A24';
  ctx.font = '700 42px "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  const titleLines = wrapCanvasText(ctx, title, 860);
  let y = 846;
  for (const tl of titleLines) {
    ctx.fillText(tl, 540, y);
    y += 56;
  }

  // Body Text
  ctx.fillStyle = '#5F564B';
  ctx.font = '500 28px "Noto Sans TC", sans-serif';
  const bodyLines = wrapCanvasText(ctx, body, 830);
  y += 14;
  for (const bl of bodyLines.slice(0, 4)) {
    ctx.fillText(bl, 540, y);
    y += 44;
  }

  // Highlight Quote Box
  if (subQuote) {
    const qY = Math.min(1110, y + 24);
    drawRoundedRect(ctx, 110, qY, 860, 116, 22);
    ctx.fillStyle = '#FBF6EC';
    ctx.fill();
    ctx.strokeStyle = 'rgba(170,146,73,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#7A6326';
    ctx.font = '600 25px "Noto Sans TC", sans-serif';
    const qLines = wrapCanvasText(ctx, subQuote, 790);
    let qTextY = qY + (qLines.length === 1 ? 66 : 48);
    for (const ql of qLines.slice(0, 2)) {
      ctx.fillText(ql, 540, qTextY);
      qTextY += 38;
    }
  }

  // Footer Watermark
  ctx.fillStyle = '#AA9249';
  ctx.font = '700 22px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
  ctx.fillText('MARC & POMPOMPURIN · Threads @1130marc · marc60809-creator.github.io', 540, 1272);

  const link = document.createElement('a');
  link.download = filename || 'marc-pompompurin-card.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function buildThreadsIntentUrl(text) {
  return `https://www.threads.net/intent/post?text=${encodeURIComponent(text)}`;
}

// ============================================================================
// MAIN EXPORT: INITIALIZE ALL 4 STORY & INTERACTIVE FEATURES
// ============================================================================
export function initStoryExperience({ onJumpToScene }) {
  // --------------------------------------------------------------------------
  // 0. UNIFIED EXPLORE HUB TAB CONTROLLER (靈感籤測驗 / 暖居圖鑑 / 每週畫廊)
  // --------------------------------------------------------------------------
  const exploreHubEl = document.getElementById('explore-hub');
  const exploreTabs = Array.from(document.querySelectorAll('[data-explore-tab]'));
  const explorePanes = Array.from(document.querySelectorAll('[data-explore-pane]'));

  function activateExploreTab(tabId, shouldScroll = false) {
    exploreTabs.forEach((btn) => {
      const active = btn.dataset.exploreTab === tabId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    explorePanes.forEach((pane) => {
      pane.classList.toggle('is-active', pane.dataset.explorePane === tabId);
    });
    if (shouldScroll && exploreHubEl) {
      exploreHubEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  exploreTabs.forEach((btn) => {
    btn.addEventListener('click', () => activateExploreTab(btn.dataset.exploreTab, false));
  });

  // Expose cleanly for Menu Drawer & Footer SITE MAP links
  window.__activateExploreTab = activateExploreTab;

  // --------------------------------------------------------------------------
  // A. LANDING LIVING-ROOM CORNER THEATER (可點擊暖居小劇場)
  // --------------------------------------------------------------------------
  const hotspotEls = Array.from(document.querySelectorAll('[data-theater-spot]'));
  const chipContainer = document.getElementById('theater-chip-bar');
  const storyThumb = document.getElementById('theater-story-thumb');
  const storyCode = document.getElementById('theater-story-code');
  const storyTitle = document.getElementById('theater-story-title');
  const storySub = document.getElementById('theater-story-sub');
  const storyDialogues = document.getElementById('theater-dialogues');
  const storyCta = document.getElementById('theater-story-cta');
  const storyCard = document.getElementById('theater-story-panel');

  let activeSpotId = 'scarf';

  function renderTheaterScene(spotId, animate = true) {
    const data = THEATER_SCENES.find((s) => s.id === spotId) || THEATER_SCENES[0];
    activeSpotId = data.id;

    hotspotEls.forEach((el) => {
      el.classList.toggle('is-active', el.dataset.theaterSpot === data.id);
    });

    if (chipContainer) {
      Array.from(chipContainer.querySelectorAll('[data-chip-spot]')).forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.chipSpot === data.id);
      });
    }

    if (storyThumb) {
      storyThumb.src = data.thumb;
      storyThumb.alt = data.title;
    }
    if (storyCode) storyCode.textContent = data.code;
    if (storyTitle) storyTitle.textContent = data.title;
    if (storySub) storySub.textContent = data.subtitle;

    if (storyDialogues) {
      storyDialogues.innerHTML = data.dialogues
        .map(
          (d) => `
          <div class="theater-bubble is-${d.speaker}">
            <span class="theater-speaker-tag">${d.speaker === 'purin' ? '🍮 ' : '☕ '}${d.name}</span>
            <p>${d.text}</p>
          </div>
        `
        )
        .join('');
    }

    if (storyCta) {
      storyCta.textContent = data.ctaLabel;
      storyCta.onclick = () => {
        const act = data.ctaAction;
        if (act.type === 'external') {
          window.open(act.url, '_blank', 'noopener,noreferrer');
        } else if (act.type === 'scene') {
          if (onJumpToScene) onJumpToScene(act.scene, act.mood);
        } else if (act.type === 'scroll') {
          if (act.target === '#nordic-guide') {
            activateExploreTab('guide', true);
          } else if (act.target === '#daily-oracle') {
            activateExploreTab('oracle', true);
          } else if (act.target === '#weekly-updates') {
            activateExploreTab('weekly', true);
          } else {
            const targetEl = document.querySelector(act.target);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
          }
          if (act.guideId) expandGuideCard(act.guideId);
        }
      };
    }

    if (animate && storyCard) {
      storyCard.classList.remove('is-popping');
      void storyCard.offsetWidth;
      storyCard.classList.add('is-popping');
    }
  }

  if (chipContainer) {
    chipContainer.innerHTML = THEATER_SCENES.map(
      (s) =>
        `<button type="button" class="theater-chip-btn${s.id === activeSpotId ? ' is-active' : ''}" data-chip-spot="${s.id}">${s.chip}</button>`
    ).join('');
    chipContainer.querySelectorAll('[data-chip-spot]').forEach((btn) => {
      btn.addEventListener('click', () => renderTheaterScene(btn.dataset.chipSpot, true));
    });
  }

  hotspotEls.forEach((el) => {
    const spotId = el.dataset.theaterSpot;
    el.addEventListener('click', () => renderTheaterScene(spotId, true));
    el.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 900 && activeSpotId !== spotId) {
        renderTheaterScene(spotId, true);
      }
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        renderTheaterScene(spotId, true);
      }
    });
  });

  renderTheaterScene('scarf', false);

  // Landing quick jump buttons
  const btnJump3d = document.getElementById('btn-theater-3d');
  if (btnJump3d) {
    btnJump3d.addEventListener('click', () => {
      if (onJumpToScene) onJumpToScene('dining');
    });
  }
  const btnJumpOracle = document.getElementById('btn-theater-oracle');
  if (btnJumpOracle) {
    btnJumpOracle.addEventListener('click', () => {
      activateExploreTab('oracle', true);
    });
  }

  // --------------------------------------------------------------------------
  // B. DAILY HYGGE FORTUNE DRAW & NORDIC OBJECT QUIZ (#daily-oracle)
  // --------------------------------------------------------------------------
  const oracleTabs = Array.from(document.querySelectorAll('[data-oracle-tab]'));
  const fortunePanel = document.getElementById('oracle-panel-fortune');
  const quizPanel = document.getElementById('oracle-panel-quiz');

  oracleTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.oracleTab;
      oracleTabs.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (fortunePanel) fortunePanel.classList.toggle('is-active', mode === 'fortune');
      if (quizPanel) quizPanel.classList.toggle('is-active', mode === 'quiz');
    });
  });

  // --- Fortune Draw Logic ---
  const fortuneIdle = document.getElementById('fortune-idle');
  const fortuneResult = document.getElementById('fortune-result');
  const btnDrawFortune = document.getElementById('btn-draw-fortune');
  const btnRedrawFortune = document.getElementById('btn-redraw-fortune');
  const btnShareFortuneThreads = document.getElementById('btn-share-fortune-threads');
  const btnCopyFortune = document.getElementById('btn-copy-fortune');
  const btnDownloadFortune = document.getElementById('btn-download-fortune');
  const fortuneArt = document.getElementById('fortune-art');
  const fortuneRank = document.getElementById('fortune-rank');
  const fortuneTitle = document.getElementById('fortune-title');
  const fortuneActivity = document.getElementById('fortune-activity');
  const fortuneQuote = document.getElementById('fortune-quote');
  const fortuneLuckyItem = document.getElementById('fortune-lucky-item');
  const fortuneColorDot = document.getElementById('fortune-color-dot');
  const fortuneColorName = document.getElementById('fortune-color-name');
  const fortuneShaker = document.getElementById('fortune-shaker');

  let currentFortune = null;
  let lastFortuneIdx = -1;

  function showFortune(fortune) {
    currentFortune = fortune;
    if (fortuneArt) {
      fortuneArt.src = fortune.artSrc;
      fortuneArt.alt = fortune.title;
    }
    if (fortuneRank) fortuneRank.textContent = fortune.rank;
    if (fortuneTitle) fortuneTitle.textContent = fortune.title;
    if (fortuneActivity) fortuneActivity.textContent = fortune.activity;
    if (fortuneQuote) fortuneQuote.textContent = fortune.quote;
    if (fortuneLuckyItem) fortuneLuckyItem.textContent = fortune.luckyItem;
    if (fortuneColorDot) fortuneColorDot.style.background = fortune.luckyColorHex;
    if (fortuneColorName) fortuneColorName.textContent = fortune.luckyColorName;

    if (btnShareFortuneThreads) {
      const shareText = `🍮 我今天在「布丁狗與馬克」抽到【${fortune.rank}】${fortune.title}！\n${fortune.quote}\n幸運北歐小物：${fortune.luckyItem}\n\n來抽你的今日暖居靈感籤 👉 https://marc60809-creator.github.io/ @1130marc`;
      btnShareFortuneThreads.href = buildThreadsIntentUrl(shareText);
    }

    if (fortuneIdle) fortuneIdle.style.display = 'none';
    if (fortuneResult) {
      fortuneResult.classList.add('is-revealed');
      fortuneResult.style.display = 'grid';
    }
  }

  function triggerFortuneDraw() {
    if (fortuneShaker) {
      fortuneShaker.classList.remove('is-shaking');
      void fortuneShaker.offsetWidth;
      fortuneShaker.classList.add('is-shaking');
    }
    let idx = Math.floor(Math.random() * DAILY_FORTUNES.length);
    if (idx === lastFortuneIdx) idx = (idx + 1) % DAILY_FORTUNES.length;
    lastFortuneIdx = idx;

    setTimeout(() => {
      showFortune(DAILY_FORTUNES[idx]);
    }, 360);
  }

  if (btnDrawFortune) btnDrawFortune.addEventListener('click', triggerFortuneDraw);
  if (btnRedrawFortune) {
    btnRedrawFortune.addEventListener('click', () => {
      let idx = Math.floor(Math.random() * DAILY_FORTUNES.length);
      if (idx === lastFortuneIdx) idx = (idx + 1) % DAILY_FORTUNES.length;
      lastFortuneIdx = idx;
      showFortune(DAILY_FORTUNES[idx]);
    });
  }

  if (btnCopyFortune) {
    btnCopyFortune.addEventListener('click', async () => {
      if (!currentFortune) return;
      const text = `🍮 今日暖居靈感籤：【${currentFortune.rank}】${currentFortune.title}\n${currentFortune.activity}\n${currentFortune.quote}\n👉 https://marc60809-creator.github.io/ (@1130marc)`;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btnCopyFortune.textContent;
        btnCopyFortune.textContent = '已複製文案 ✓';
        setTimeout(() => {
          btnCopyFortune.textContent = orig;
        }, 1800);
      } catch {
        window.prompt('複製以下分享文案：', text);
      }
    });
  }

  if (btnDownloadFortune) {
    btnDownloadFortune.addEventListener('click', () => {
      if (!currentFortune) return;
      downloadShareCardPng({
        kicker: 'TODAY’S HYGGE FORTUNE · 今日暖居靈感籤',
        badge: currentFortune.rank,
        title: currentFortune.title,
        body: `${currentFortune.activity} 幸運北歐小物：${currentFortune.luckyItem}（${currentFortune.luckyColorName}）`,
        subQuote: currentFortune.quote,
        imgSrc: currentFortune.artSrc,
        accentHex: currentFortune.luckyColorHex,
        filename: `marc-purin-fortune-${currentFortune.id}.png`,
      });
    });
  }

  // --- Nordic Object Quiz Logic ---
  const quizStepBox = document.getElementById('quiz-step-box');
  const quizResultBox = document.getElementById('quiz-result-box');
  const quizProgressText = document.getElementById('quiz-progress-text');
  const quizProgressFill = document.getElementById('quiz-progress-fill');
  const quizQuestionEl = document.getElementById('quiz-question-text');
  const quizOptionsEl = document.getElementById('quiz-options-list');

  const quizResArt = document.getElementById('quiz-res-art');
  const quizResBadge = document.getElementById('quiz-res-badge');
  const quizResName = document.getElementById('quiz-res-name');
  const quizResTagline = document.getElementById('quiz-res-tagline');
  const quizResDesc = document.getElementById('quiz-res-desc');
  const quizResPurin = document.getElementById('quiz-res-purin');
  const quizResTags = document.getElementById('quiz-res-tags');
  const btnShareQuizThreads = document.getElementById('btn-share-quiz-threads');
  const btnDownloadQuiz = document.getElementById('btn-download-quiz');
  const btnRestartQuiz = document.getElementById('btn-restart-quiz');

  let quizStep = 0;
  let quizScores = { chair: 0, lamp: 0, chemex: 0, blanket: 0 };
  let activeQuizResult = null;

  function renderQuizStep() {
    const qObj = QUIZ_QUESTIONS[quizStep];
    if (!qObj) return;
    if (quizStepBox) quizStepBox.style.display = 'block';
    if (quizResultBox) quizResultBox.style.display = 'none';
    if (quizProgressText) quizProgressText.textContent = `問題 ${quizStep + 1} / ${QUIZ_QUESTIONS.length}`;
    if (quizProgressFill) quizProgressFill.style.width = `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%`;
    if (quizQuestionEl) quizQuestionEl.textContent = qObj.q;

    if (quizOptionsEl) {
      quizOptionsEl.innerHTML = '';
      qObj.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';
        btn.innerHTML = `<span class="quiz-opt-idx">${String.fromCharCode(65 + i)}</span><span>${opt.label}</span>`;
        btn.addEventListener('click', () => {
          quizScores[opt.type] = (quizScores[opt.type] || 0) + 1;
          quizStep += 1;
          if (quizStep < QUIZ_QUESTIONS.length) {
            renderQuizStep();
          } else {
            showQuizResult();
          }
        });
        quizOptionsEl.appendChild(btn);
      });
    }
  }

  function showQuizResult() {
    const winnerKey = Object.keys(quizScores).reduce((best, k) =>
      quizScores[k] > quizScores[best] ? k : best
    );
    const res = QUIZ_RESULTS[winnerKey] || QUIZ_RESULTS.chair;
    activeQuizResult = res;

    if (quizStepBox) quizStepBox.style.display = 'none';
    if (quizResultBox) quizResultBox.style.display = 'grid';

    if (quizResArt) {
      quizResArt.src = res.artSrc;
      quizResArt.alt = res.name;
    }
    if (quizResBadge) quizResBadge.textContent = res.badge;
    if (quizResName) quizResName.textContent = res.name;
    if (quizResTagline) quizResTagline.textContent = res.tagline;
    if (quizResDesc) quizResDesc.textContent = res.desc;
    if (quizResPurin) quizResPurin.textContent = res.purinNote;
    if (quizResTags) {
      quizResTags.innerHTML = res.tags.map((tag) => `<span class="quiz-res-tag">${tag}</span>`).join('');
    }
    if (btnShareQuizThreads) {
      const shareText = `🪑 測出我的北歐生活小物靈魂是【${res.name}】！\n${res.tagline}\n${res.purinNote}\n\n你也來測測看 👉 https://marc60809-creator.github.io/ @1130marc`;
      btnShareQuizThreads.href = buildThreadsIntentUrl(shareText);
    }
  }

  if (btnRestartQuiz) {
    btnRestartQuiz.addEventListener('click', () => {
      quizStep = 0;
      quizScores = { chair: 0, lamp: 0, chemex: 0, blanket: 0 };
      renderQuizStep();
    });
  }

  if (btnDownloadQuiz) {
    btnDownloadQuiz.addEventListener('click', () => {
      if (!activeQuizResult) return;
      downloadShareCardPng({
        kicker: 'NORDIC OBJECT QUIZ · 北歐生活小物測驗結果',
        badge: activeQuizResult.tags.join(' '),
        title: `你是「${activeQuizResult.name}」`,
        body: activeQuizResult.desc,
        subQuote: activeQuizResult.purinNote,
        imgSrc: activeQuizResult.artSrc,
        accentHex: activeQuizResult.colorHex,
        filename: `marc-purin-nordic-${activeQuizResult.id}.png`,
      });
    });
  }

  renderQuizStep();

  // --------------------------------------------------------------------------
  // C. MARC'S NORDIC LIVING GUIDE (馬克的暖居圖鑑)
  // --------------------------------------------------------------------------
  const guideGrid = document.getElementById('nordic-guide-grid');

  function expandGuideCard(guideId) {
    if (!guideGrid) return;
    const targetCard = guideGrid.querySelector(`[data-guide-id="${guideId}"]`);
    if (targetCard) {
      targetCard.classList.add('is-expanded');
      const toggleBtn = targetCard.querySelector('.guide-expand-btn');
      if (toggleBtn) toggleBtn.textContent = '收合設計小故事 ▲';
    }
  }

  if (guideGrid) {
    guideGrid.innerHTML = '';
    NORDIC_GUIDE_ITEMS.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = `guide-card${idx === 0 ? ' is-expanded' : ''}`;
      card.dataset.guideId = item.id;
      card.innerHTML = `
        <div class="guide-visual">
          ${renderGuideIllustrationSvg(item.svgType)}
          <span class="guide-no-badge">${item.no}</span>
          <span class="guide-era-pill">${item.era}</span>
        </div>
        <div class="guide-body">
          <h3 class="guide-card-title">${item.title}</h3>
          <p class="guide-short-desc">${item.shortDesc}</p>
          <div class="guide-expand-body">
            <p class="guide-story-text">${item.story}</p>
            <div class="guide-note is-purin">
              <strong>🍮 ${item.purinReview.split('：')[0]}</strong>
              <span>${item.purinReview.split('：')[1]}</span>
            </div>
            <div class="guide-note is-sustain">
              <strong>🌿 ${item.sustainTip.split('：')[0]}</strong>
              <span>${item.sustainTip.split('：')[1]}</span>
            </div>
          </div>
          <div class="guide-card-actions">
            <button type="button" class="guide-expand-btn">${idx === 0 ? '收合設計小故事 ▲' : '展開設計故事與試坐筆記 ▼'}</button>
            <button type="button" class="guide-scene-btn">${item.sceneLink.label}</button>
          </div>
        </div>
      `;

      const expandBtn = card.querySelector('.guide-expand-btn');
      expandBtn.addEventListener('click', () => {
        const expanded = card.classList.toggle('is-expanded');
        expandBtn.textContent = expanded ? '收合設計小故事 ▲' : '展開設計故事與試坐筆記 ▼';
      });

      const sceneBtn = card.querySelector('.guide-scene-btn');
      sceneBtn.addEventListener('click', () => {
        if (onJumpToScene) onJumpToScene(item.sceneLink.scene, item.sceneLink.mood);
      });

      guideGrid.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // D. HEART-TO-HAPPY POMPOMPURIN EASTER EGG & PET/PUDDING COUNTER
  //    Click the Heart ♡ (or sticker / pudding) -> Teary Purin jumps into Happy Purin!
  //    Click "偷吃一口" -> Turns into Pouty Steaming Purin until cheered up by ♡!
  // --------------------------------------------------------------------------
  const PET_STORAGE_KEY = 'marc_purin_pet_counter_v1';
  const BASE_PATS = 1284;
  const BASE_PUDDINGS = 869;

  const STICKER_SRCS = {
    plead: 'assets/stickers/purin-plead.png',
    happy: 'assets/stickers/purin-happy.png',
    pouty: 'assets/stickers/purin-pouty.png',
  };

  // Preload all 3 transparent die-cut sticker PNGs for instant 0ms mood swap!
  Object.values(STICKER_SRCS).forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  const HEART_LINES = [
    '耶！！按一下愛心我就開心起飛啦 🙌✨',
    '嗚哇～頭頂跟心裡都暖呼呼的，尾巴轉成直升機啦！',
    '被你按了愛心瞬間復活！今天的好運也分你一半 💛',
    '馬克你看！有人按愛心把我哄得超開心 🍮✨',
  ];

  const PUDDING_LINES = [
    '哇！！是焦糖布丁！！分馬克一口嗎…嗯還是自己吃光好了🍮',
    '入口即化的幸福味道～這是今天收到的最棒禮物！',
    '布丁能量 100% 補滿！直接開心起飛到屋頂啦 ✨',
    '謝謝你的焦糖布丁！明天也要一起可可愛愛喔 💛',
  ];

  const POUTY_LINES = [
    '哼！！不准偷吃我的焦糖布丁啦！快按愛心 ♡ 哄我 😤💨',
    '氣噗噗！那是我留到晚上八點吃的布丁耶！按愛心才原諒你 😤',
    '雙手抱胸生氣三秒鐘！…好啦按一下愛心就馬上消氣 🥺',
  ];

  let chimeCtx = null;
  function playCuteChime(mode = 'happy') {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!chimeCtx) chimeCtx = new AudioCtx();
      if (chimeCtx.state === 'suspended') chimeCtx.resume();
      const now = chimeCtx.currentTime;
      const notes = mode === 'pouty' ? [349.23, 293.66] : [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = chimeCtx.createOscillator();
        const gain = chimeCtx.createGain();
        osc.type = mode === 'pouty' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.065);
        gain.gain.setValueAtTime(0.001, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.065, now + i * 0.065 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.22);
        osc.connect(gain);
        gain.connect(chimeCtx.destination);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.24);
      });
    } catch {
      // Ignore audio restrictions silently
    }
  }

  function loadPetStats() {
    try {
      const raw = localStorage.getItem(PET_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          pats: Number(parsed.pats) || 0,
          puddings: Number(parsed.puddings) || 0,
        };
      }
    } catch {
      // ignore storage failure
    }
    return { pats: 0, puddings: 0 };
  }

  function savePetStats(stats) {
    try {
      localStorage.setItem(PET_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore storage failure
    }
  }

  const petStats = loadPetStats();
  let sessionHearts = 0;
  let patLineIdx = 0;
  let puddingLineIdx = 0;
  let poutyLineIdx = 0;
  let calmBackTimer = null;

  const stickerBtn = document.getElementById('btn-purin-sticker');
  const moodImg = document.getElementById('purin-mood-img');
  const moodBadge = document.getElementById('purin-mood-badge');
  const heartMagicBtn = document.getElementById('btn-purin-heart');
  const heartMagicLabel = document.getElementById('heart-magic-label');
  const teaseBtn = document.getElementById('btn-purin-tease');
  const sharePurinHeartBtn = document.getElementById('btn-share-purin-heart');

  function setPurinMood(mood) {
    if (!moodImg || !stickerBtn) return;
    moodImg.src = STICKER_SRCS[mood] || STICKER_SRCS.plead;
    stickerBtn.classList.remove('is-plead', 'is-happy', 'is-pouty', 'is-jumping');
    void stickerBtn.offsetWidth;
    stickerBtn.classList.add(`is-${mood}`, 'is-jumping');

    if (mood === 'happy') {
      moodImg.alt = '開心起飛歡呼的布丁狗';
      if (moodBadge) moodBadge.textContent = sessionHearts >= 5 ? `🚀 ${sessionHearts}連擊超開心！` : '✨ 開心起飛！';
      if (heartMagicBtn) heartMagicBtn.classList.add('is-liked');
      if (heartMagicLabel) heartMagicLabel.textContent = sessionHearts > 1 ? `已送愛心 ×${sessionHearts}！` : '布丁狗超開心！';
      const heartIcon = heartMagicBtn?.querySelector('.heart-svg-icon');
      if (heartIcon) heartIcon.textContent = '♥';
    } else if (mood === 'pouty') {
      moodImg.alt = '氣噗噗雙手抱胸冒煙的布丁狗';
      if (moodBadge) moodBadge.textContent = '😤 氣噗噗！';
      if (heartMagicBtn) heartMagicBtn.classList.remove('is-liked');
      if (heartMagicLabel) heartMagicLabel.textContent = '快按愛心 ♡ 哄他！';
      const heartIcon = heartMagicBtn?.querySelector('.heart-svg-icon');
      if (heartIcon) heartIcon.textContent = '♡';
    } else {
      moodImg.alt = '委屈水汪汪的布丁狗';
      if (moodBadge) moodBadge.textContent = '🥺 求安慰';
      if (heartMagicBtn) heartMagicBtn.classList.remove('is-liked');
      if (heartMagicLabel) heartMagicLabel.textContent = '按一下愛心讓他開心！';
      const heartIcon = heartMagicBtn?.querySelector('.heart-svg-icon');
      if (heartIcon) heartIcon.textContent = '♡';
    }

    // After 7.5s of idle joy, gently drift back to pleading so visitors can press ♡ again!
    clearTimeout(calmBackTimer);
    if (mood === 'happy') {
      calmBackTimer = setTimeout(() => {
        setPurinMood('plead');
      }, 7500);
    }
  }

  function syncPetCounters(reactionText = null) {
    const totalPats = BASE_PATS + petStats.pats;
    const totalPuddings = BASE_PUDDINGS + petStats.puddings;

    document.querySelectorAll('[data-pet-count="pat"], [data-pet-count="heart"]').forEach((el) => {
      el.textContent = totalPats.toLocaleString();
    });
    document.querySelectorAll('[data-pet-count="pudding"]').forEach((el) => {
      el.textContent = totalPuddings.toLocaleString();
    });
    if (sharePurinHeartBtn) {
      const countPhrase = sessionHearts > 0 ? `連續按了 ${sessionHearts} 下愛心 ♡，` : '按了一下愛心 ♡，';
      const shareText = `🍮 我在布丁狗與馬克網站${countPhrase}委屈布丁狗瞬間開心起飛了！💛✨ 你按了幾下？\n👉 https://marc60809-creator.github.io/ @1130marc`;
      sharePurinHeartBtn.href = buildThreadsIntentUrl(shareText);
    }
    if (reactionText) {
      document.querySelectorAll('[data-pet-reaction]').forEach((el) => {
        el.textContent = reactionText;
        el.classList.remove('is-pop');
        void el.offsetWidth;
        el.classList.add('is-pop');
      });
    }
  }

  function spawnFloatingBurst(anchorEl, emojis = ['💛', '❤️', '✨']) {
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const list = Array.isArray(emojis) ? emojis : [emojis];
    for (let i = 0; i < 6; i++) {
      const span = document.createElement('span');
      span.className = 'pet-float-burst';
      span.textContent = list[i % list.length];
      span.style.left = `${rect.left + rect.width * (0.15 + Math.random() * 0.7)}px`;
      span.style.top = `${rect.top + window.scrollY - 4}px`;
      span.style.setProperty('--dx', `${(Math.random() - 0.5) * 92}px`);
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 980);
    }
  }

  function triggerHappyHeart(anchorEl) {
    petStats.pats += 1;
    sessionHearts += 1;
    savePetStats(petStats);
    playCuteChime('happy');
    setPurinMood('happy');

    let line;
    if (sessionHearts === 5) {
      line = '連續按 5 下愛心！布丁狗已經開心飛到屋頂啦 🚀🍮';
    } else if (sessionHearts === 10) {
      line = '10 連擊超級大吉！布丁狗宣布你今天全宇宙最好運 💛🎉';
    } else {
      line = HEART_LINES[patLineIdx % HEART_LINES.length];
      patLineIdx += 1;
    }

    syncPetCounters(`✨ 布丁狗：「${line}」`);
    spawnFloatingBurst(stickerBtn || anchorEl, ['❤️', '💛', '✨', '🍮']);
  }

  document.querySelectorAll('[data-pet-action="pat"], [data-pet-action="heart"]').forEach((btn) => {
    btn.addEventListener('click', () => triggerHappyHeart(btn));
  });

  if (stickerBtn) {
    stickerBtn.addEventListener('click', () => triggerHappyHeart(stickerBtn));
  }

  document.querySelectorAll('[data-pet-action="pudding"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      petStats.puddings += 1;
      sessionHearts += 1;
      savePetStats(petStats);
      playCuteChime('happy');
      setPurinMood('happy');
      const line = PUDDING_LINES[puddingLineIdx % PUDDING_LINES.length];
      puddingLineIdx += 1;
      syncPetCounters(`🍮 布丁狗：「${line}」`);
      spawnFloatingBurst(stickerBtn || btn, ['🍮', '💛', '✨']);
    });
  });

  if (teaseBtn) {
    teaseBtn.addEventListener('click', () => {
      playCuteChime('pouty');
      setPurinMood('pouty');
      const line = POUTY_LINES[poutyLineIdx % POUTY_LINES.length];
      poutyLineIdx += 1;
      syncPetCounters(`😤 布丁狗：「${line}」`);
      spawnFloatingBurst(stickerBtn || teaseBtn, ['💨', '😤', '🍮']);
    });
  }

  syncPetCounters();
}
