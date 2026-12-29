/*
 * 沖縄ホテルビュッフェ データ
 * ------------------------------------------------------------
 * 1件追加するときは、下の配列にオブジェクトを1つ足すだけでOKです。
 * 編集したあとは必ず `node scripts/build-pages.js` を実行して、
 * 詳細ページ（hotel/<id>/）・トップの一覧・sitemap.xml を作り直してください。
 * id は詳細ページのURLになるので、一度公開した id は変えないでください。
 *
 *  id        : 半角英数字の一意なID
 *  hotel     : ホテル名
 *  restaurant: レストラン名（不明なら空文字）
 *  area      : "naha" | "south" | "central" | "west" | "north" | "islands"
 *  city      : 市町村名（表示用）
 *  lat, lng  : 地図のピンの位置（緯度・経度）。住所から調べる。分からなければ null（地図に出ない）
 *  meals     : 提供している時間帯 ["breakfast","lunch","dinner"] のうち該当するもの
 *  prices    : { lunch: {adult, child}, dinner: {adult, child} }  ※円・不明なら null
 *  priceNote : 料金についての補足（土日祝のみ・サービス料別 など）
 *  hours     : 営業時間の補足
 *  tags      : 特徴タグ
 *  description: 紹介文
 *  source    : 情報の出典URL（ない場合は null）
 *  checked   : 情報を確認した日（YYYY-MM-DD）
 *
 * 料金は時期・曜日・宿泊有無で変わります。掲載前に必ず公式サイトで再確認してください。
 */
window.BUFFETS = [
  {
    id: "royalpark-iconic-naha",
    hotel: "ザ ロイヤルパークホテル アイコニック 那覇",
    restaurant: "THE 7th TERRACE RYUKYU",
    area: "naha",
    city: "那覇市（県庁前駅すぐ）",
    lat: 26.21473,
    lng: 127.67904,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 4400, child: 2700 },
      dinner: null
    },
    priceNote: "土日祝ランチのフルビュッフェ大人4,400円・6〜12歳2,700円・4〜5歳1,000円（税サ込・90分制）。平日はプリフィクス式のハーフビュッフェ大人3,850円（2026年11月1日〜2027年1月29日の冬メニュー）。2026年12月30日〜2027年1月3日は年末年始ビュッフェ（ランチ大人5,000円、ディナー大人10,000円・フリードリンク付、1/1・2は朝食ビュッフェ大人4,500円）",
    hours: "ランチ 11:30〜15:00（L.O.14:00）",
    tags: ["駅近", "ローストビーフ", "期間限定フェアあり", "県産食材"],
    description: "7階のオールデイダイニング。冬は地中海料理に県産食材を合わせたランチで、年末年始（12/30〜1/3）は初開催のディナービュッフェも予定。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5576731.html",
    checked: "2026-12-29"
  },
  {
    id: "harborview-printemps",
    hotel: "沖縄ハーバービューホテル",
    restaurant: "プランタン",
    area: "naha",
    city: "那覇市（壺川駅から徒歩約10分）",
    lat: 26.2089,
    lng: 127.6805,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 4000, child: 2800 },
      dinner: { adult: 5500, child: 3850 }
    },
    priceNote: "ランチ平日 大人4,000円・6〜11歳2,800円、土日祝 大人4,500円・3,150円。ディナー平日 大人5,500円・3,850円、土日祝 大人6,000円・4,200円（税サ込・90分制、5歳以下は大人1名につき1名無料）。2026年12月26日〜2027年1月7日「ベストセレクションブッフェ」、1月8日〜2月28日は冬のフランス郷土料理フェアで、いずれも同料金。2027年1月1〜3日は新春ビュッフェ：ランチ大人5,000円・3,500円、ディナー大人6,500円・4,550円（各2部制）",
    hours: "ランチ 11:30〜15:00（土日祝は2部制）／ディナー 17:30〜22:00（L.O.21:30、土日祝は時間が異なる場合あり）",
    tags: ["ライブキッチン", "老舗ホテル", "子連れOK"],
    description: "ライブキッチンが人気の本格ビュッフェ。1月1〜3日は新春ビュッフェ、1月8日〜2月28日はフランス北部・東部の郷土料理フェア。",
    source: "https://oka-hvh.com/restaurant/printemps/",
    checked: "2026-12-29"
  },
  {
    id: "southgate-sail-kitchen",
    hotel: "サウスゲートホテル沖縄",
    restaurant: "The Sail Kitchen",
    area: "naha",
    city: "那覇市前島（美栄橋駅から徒歩約6分）",
    lat: 26.2238,
    lng: 127.68389,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 3800, child: 1900 },
      dinner: null
    },
    priceNote: "ランチ平日大人3,800円・土日祝3,900円（公式メニューPDF）、子ども（6歳〜小学生）平日1,900円・土日祝1,950円（税込／TableCheck 2026年12月時点）。ディナーは公式サイトでコース・アラカルトと案内されており、ビュッフェではない",
    hours: "ランチ 11:30〜15:30（L.O.14:00）",
    tags: ["ランチビュッフェ", "世界の料理", "駐車場あり"],
    description: "世界各国の料理が並ぶランチビュッフェ。ビュッフェに加えてオーダー式の料理も選べる。",
    source: "https://southgatehotel.jp/restaurant/the-sail-kitchen",
    checked: "2026-12-29"
  },
  {
    id: "prince-ginowan-jinon",
    hotel: "沖縄プリンスホテル オーシャンビューぎのわん",
    restaurant: "ジノーン",
    area: "central",
    city: "宜野湾市",
    lat: 26.27717,
    lng: 127.7324,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 3900, child: 1900 },
      dinner: { adult: 5500, child: 2700 }
    },
    priceNote: "2026年11月28日〜2027年2月8日「冬の美食 -Winter Harmony-」：ランチ平日大人3,900円・土休日4,500円、ディナー平日5,500円・土休日6,000円（税・サ込）。子ども（小学生）は平日ランチ1,900円・ディナー2,700円、土休日ランチ2,300円・ディナー2,900円。12/31〜1/3は特別メニューで料金が異なる。2027年1月12〜14日は設備点検のため営業時間変更",
    hours: "ランチ 11:30〜15:00（L.O.14:30）／ディナー 17:30〜21:30（L.O.21:00）",
    tags: ["オーシャンビュー", "季節フェア", "県産食材"],
    description: "季節ごとにテーマを変えるビュッフェフェアを開催。冬は2027年2月8日まで「Winter Harmony」。",
    source: "https://www.princehotels.co.jp/ginowan/plan/jinon/2026season-buffet_winter",
    checked: "2026-12-29"
  },
  {
    id: "hilton-chatan",
    hotel: "ヒルトン沖縄北谷リゾート",
    restaurant: "スリユン",
    area: "central",
    city: "北谷町（アメリカンビレッジ隣接）",
    lat: 26.31867,
    lng: 127.75485,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 3950, child: 1900 },
      dinner: { adult: 5200, child: null }
    },
    priceNote: "2026年11月10日〜2027年3月8日「和食フェア」：平日ランチ大人3,950円・小学生1,900円、ディナー大人5,200円、土日祝ランチはカニ食べ放題付6,450円（税サ込・6歳未満無料／一休掲載のホテルプラン）。2026年12月31日〜2027年1月2日は年末年始特別ビュッフェ：ランチ（11:30〜15:45）大人7,000円・6〜12歳3,500円、ディナー（17:00〜21:45）大人8,000円・6〜12歳4,000円（税・サ込、ディナーは和牛しゃぶしゃぶ付き）。1月1日はおせち朝食6,500円（限定50食・要予約）",
    hours: "ランチ 11:30〜15:00／ディナー 17:30〜21:30（12/31〜1/2はランチ 11:30〜15:45・ディナー 17:00〜21:45）",
    tags: ["アメリカンビレッジ", "サンセット", "リゾート", "和食フェア"],
    description: "美浜アメリカンビレッジに隣接するリゾートのビュッフェレストラン。冬〜春は和食フェア、12/31〜1/2はズワイガニなどが並ぶ年末年始特別ビュッフェ。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5569245.html",
    checked: "2026-12-22"
  },
  {
    id: "ana-manza",
    hotel: "ANAインターコンチネンタル万座ビーチリゾート",
    restaurant: "オーキッド",
    area: "west",
    city: "恩納村",
    lat: 26.5057,
    lng: 127.85966,
    meals: ["dinner"],
    prices: {
      lunch: null,
      dinner: { adult: 6000, child: 3500 }
    },
    priceNote: "琉球料理ディナービュッフェ 大人6,000円・小学生3,500円（ソフトドリンク・ショーチャージ込、サービス料15%別）",
    hours: "",
    tags: ["琉球料理", "ショーあり", "リゾート"],
    description: "琉球料理を中心にしたディナービュッフェ。伝統芸能ショーとセットで楽しめる。",
    source: "https://www.tablecheck.com/ja/anaintercontinental-manza-orchid",
    checked: "2026-12-29"
  },
  {
    id: "sheraton-sunmarina",
    hotel: "シェラトン沖縄サンマリーナリゾート",
    restaurant: "ダイニングルーム センス",
    area: "west",
    city: "恩納村",
    lat: 26.46102,
    lng: 127.81181,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 4500, child: 2500 },
      dinner: { adult: 6700, child: 3300 }
    },
    priceNote: "2026年12月30日〜2027年1月2日は年末年始ディナービュッフェ 大人8,000円・6〜12歳4,800円・5歳以下無料。ランチ「北海道フェア」は2027年1月9日〜4月25日の土日祝：大人4,500円・65歳以上4,000円・6〜12歳2,500円・3〜5歳1,000円。ディナー「あぐー豚と島野菜フェア」は1月3日〜3月14日の金土日（2月は休み）と3月19日〜4月4日・4月17〜28日の毎日：大人6,700円・6〜12歳3,300円・3〜5歳1,500円（いずれも税サ込）",
    hours: "土日祝ランチ 11:30〜15:00（最終入店14:00）／ディナー 17:30〜21:00（最終入店20:00）",
    tags: ["リゾート", "ビーチ", "週末限定"],
    description: "ビーチ目の前のリゾート。2027年1月から、土日祝ランチは北海道フェア、週末中心のディナーはあぐー豚と島野菜のビュッフェを開催。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5607081.html",
    checked: "2026-12-29"
  },
  {
    id: "renaissance-okinawa",
    hotel: "ルネッサンス リゾート オキナワ",
    restaurant: "セイルフィッシュカフェ",
    area: "west",
    city: "恩納村",
    lat: 26.43534,
    lng: 127.78845,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 3500, child: 1750 },
      dinner: { adult: 6000, child: 3000 }
    },
    priceNote: "リゾートランチビュッフェ 大人3,500円・シニア（65歳〜）3,150円・小学生1,750円・3〜5歳1,050円、ディナー「The Buffet〜地中海＆琉球フュージョン〜」大人6,000円・小学生3,000円・3〜5歳1,800円（税・サ込／2026年12月 公式サイト）",
    hours: "ランチ 11:30〜14:30／ディナー 17:30〜21:30（水曜はランチのみ）",
    tags: ["琉球芸能", "子連れOK", "リゾート"],
    description: "オールデイダイニングのビュッフェ。ディナーは地中海と琉球の料理を組み合わせ、2027年3月まで火・木・土に琉球芸能のエンターテインメントもある。",
    source: "https://renaissance-okinawa.com/restaurant/sailfishcafe/",
    checked: "2026-12-29"
  },
  {
    id: "renaissance-fourseasons",
    hotel: "ルネッサンス リゾート オキナワ",
    restaurant: "フォーシーズン",
    area: "west",
    city: "恩納村",
    lat: 26.43534,
    lng: 127.78845,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 4300, child: 2150 },
      dinner: null
    },
    priceNote: "土・日曜のランチビュッフェ 大人4,300円・小学生2,150円・3〜5歳1,300円（税・サ込／2026年12月 公式サイト）。ディナーはビュッフェではない",
    hours: "土日ランチ 12:00〜14:30",
    tags: ["週末限定", "フレンチ", "鉄板焼", "オーシャンビュー"],
    description: "2026年4月にリニューアルしたフレンチ＆鉄板焼レストラン。週末はランチビュッフェとして営業。",
    source: "https://renaissance-okinawa.com/pages/restaurants-lunch",
    checked: "2026-12-29"
  },
  {
    id: "doubletree-chatan-matiila",
    hotel: "ダブルツリーbyヒルトン沖縄北谷リゾート",
    restaurant: "マティーラ",
    area: "central",
    city: "北谷町美浜（アメリカンビレッジ隣接）",
    lat: 26.31754,
    lng: 127.7539,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 4600, child: null },
      dinner: null
    },
    priceNote: "2026年9月19日〜2027年1月11日の土・日・月・祝日限定ランチ＆スイーツビュッフェ 大人4,600円（2026年8月のプレスリリース。税・サ扱いと子ども料金は未確認）。次回は2027年1月16日〜5月10日の土・日・月・祝日「アラビアン・ストロベリービュッフェ ～紅い宝石とトワイライト・オアシス～」大人5,300円、12:00〜14:30（2026年12月のプレスリリース https://ryukyushimpo.jp/prtimes/entry-5633808.html ）",
    hours: "12:00〜14:30（2027年1月16日からのフェア）",
    tags: ["スイーツビュッフェ", "週末限定", "アメリカンビレッジ", "いちご"],
    description: "2階のレストランで物語をテーマにしたランチ＆スイーツビュッフェを週末・祝日に開催。2027年1月16日からはいちごスイーツのフェア。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5437311.html",
    checked: "2026-12-22"
  },
  {
    id: "doubletree-naha-shuri",
    hotel: "ダブルツリーbyヒルトン那覇首里城",
    restaurant: "グランドキャッスルダイニング",
    area: "naha",
    city: "那覇市首里山川町（首里城近く）",
    lat: 26.22077,
    lng: 127.71063,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: null,
      dinner: null
    },
    priceNote: "2026年10月1日〜12月31日「World Celebration Buffet」開催中（通常料金は未確認）。2027年1月以降の内容は未確認",
    hours: "ランチ 11:30〜15:00（L.O.14:30）／ディナー 18:00〜21:30（L.O.21:00）",
    tags: ["首里城", "世界の料理", "期間限定フェアあり"],
    description: "首里城近くのホテルのビュッフェレストラン。12月末まで世界の料理をテーマにしたランチ＆ディナービュッフェ。",
    source: "https://restaurant.ikyu.com/108578/plan12895162",
    checked: "2026-12-07"
  },
  {
    id: "oriental-okinawa-qwachi",
    hotel: "オリエンタルホテル 沖縄リゾート＆スパ",
    restaurant: "Buffet & Grill QWACHI",
    area: "north",
    city: "名護市喜瀬",
    lat: 26.5302,
    lng: 127.93292,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 3500, child: 1750 },
      dinner: { adult: 7500, child: 3750 }
    },
    priceNote: "「ストロベリーフェア」（2026年12月11日〜2027年3月11日、1/22に料理入れ替え）：ランチ 大人3,500円・シニア（65歳〜）2,800円・7〜12歳1,750円・3〜6歳800円、ディナー 大人7,500円・7〜12歳3,750円・3〜6歳1,750円（宿泊者は大人7,000円。税・サ込、2歳以下無料）。ディナーは90分フリーフロー3,100円を追加可",
    hours: "ランチ 11:30〜14:30（L.O.14:00）／ディナー 18:00〜21:30（L.O.21:00）",
    tags: ["リゾート", "グリル", "いちごフェア"],
    description: "名護のリゾートホテルのビュッフェ＆グリル。2027年3月11日まで、いちごを料理にも使ったフェアを開催。",
    source: "https://www.okinawa.oriental-hotels.com/news/969/",
    checked: "2026-12-29"
  },
  {
    id: "rihga-royal-dining19",
    hotel: "リーガロイヤルグラン沖縄",
    restaurant: "Dining 19（ナインティーン）",
    area: "naha",
    city: "那覇市旭町（旭橋駅直結）",
    lat: 26.21036,
    lng: 127.67564,
    meals: ["breakfast", "lunch"],
    prices: {
      lunch: { adult: 3500, child: null },
      dinner: null
    },
    priceNote: "ランチのハーフビュッフェ（メイン1品＋ビュッフェ）は平日3,500円〜、土日祝は4,500円（フリードリンク付き）。朝食ビュッフェは大人2,640円・6〜11歳1,790円。ディナーはコース・アラカルト（7,000円〜）",
    hours: "朝食 7:00〜10:00／ランチ 12:00〜14:00／ディナー 18:00〜20:30（LO）",
    tags: ["ハーフビュッフェ", "ローストビーフ", "県庁前", "フリードリンク"],
    description: "ホテル最上階のレストラン。平日はメインを選べるハーフビュッフェランチ、土日祝はフリードリンク付きのランチ。",
    source: "https://restaurant.ikyu.com/102050/plan11708098/",
    checked: "2026-12-01"
  },
  {
    id: "twinline-yanbaru-session",
    hotel: "TWIN-LINE HOTEL YANBARU OKINAWA JAPAN（ツインラインホテル やんばる）",
    restaurant: "琉球やんばるダイニング セッション",
    area: "north",
    city: "名護市幸喜",
    lat: 26.53512,
    lng: 127.94971,
    meals: ["breakfast", "dinner"],
    prices: {
      lunch: null,
      dinner: { adult: 4950, child: 2970 }
    },
    priceNote: "ディナービュッフェ 大人4,950円・4〜12歳2,970円（税込・4歳未満無料）。朝食ビュッフェ 大人1,650円・4〜12歳1,100円。夏の期間限定プロモーション（2026年7〜10月）の料金と同額",
    hours: "朝食 6:30〜10:00（LO 9:30）／ディナー 18:00〜21:30（LO 21:00）・不定休",
    tags: ["ディナービュッフェ", "生演奏・三線ライブ", "西海岸", "子連れOK"],
    description: "1階のダイニング。ディナーはビュッフェ形式で、18:30と19:45に三線の生演奏がある。",
    source: "https://www.okinawastory.jp/gourmet/600015569",
    checked: "2026-12-01"
  },
  {
    id: "lit-nakijin-kariyun",
    hotel: "Lit Hotel NAKIJIN（リットホテル今帰仁）",
    restaurant: "kariyun（カリユン）",
    area: "north",
    city: "今帰仁村平敷",
    lat: 26.6890043,
    lng: 127.9639751,
    meals: ["breakfast", "dinner"],
    prices: {
      lunch: null,
      dinner: { adult: 5000, child: null }
    },
    priceNote: "ディナーは90分制の食べ放題・飲み放題（アルコール含む）で大人5,000円（税込）。小学生以下の料金は未確認。掲載により4,000〜6,000円の目安もあり",
    hours: "朝食 7:00〜10:00／ディナー 17:30〜22:00（LO 21:30）・定休日なし",
    tags: ["沖縄料理ビュッフェ", "アグー豚しゃぶしゃぶ", "飲み放題込み", "北部"],
    description: "沖縄料理のビュッフェ。アグー豚のしゃぶしゃぶを含む食べ放題で、アルコールも飲み放題に含まれる。",
    source: "https://r.gnavi.co.jp/ew9jc6c20000/",
    checked: "2026-12-01"
  },
  {
    id: "southernbeach-reir",
    hotel: "サザンビーチホテル＆リゾート沖縄",
    restaurant: "レイール",
    area: "south",
    city: "糸満市西崎町（美々ビーチいとまん隣接）",
    lat: 26.13199,
    lng: 127.65294,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 3500, child: 1300 },
      dinner: { adult: 4950, child: 2200 }
    },
    priceNote: "「ウィンターブッフェ〜ルージュ〜」（2026年12月1日〜2027年2月28日）：ランチ 大人3,500円・シニア3,300円・小学生1,300円・4〜6歳550円。ディナー 12/30までは大人4,950円・小学生2,200円・4〜6歳1,100円、12/31〜1/2は大人5,500円・小学生2,200円、1/3〜2/28は大人5,000円・小学生2,500円・4〜6歳1,000円（税・サ込、3歳以下無料）。12月のディナーはボイルズワイガニ食べ放題付き（12/30まで）",
    hours: "ランチ 11:30〜15:00（L.O.14:30）／ディナー 17:30〜21:30（L.O.21:00）",
    tags: ["オーシャンビュー", "カニ食べ放題", "期間限定フェアあり", "ビーチ"],
    description: "2階のオーシャンビューレストラン。冬は「赤」がテーマのランチ＆ディナービュッフェ。",
    source: "https://www.southernbeach-okinawa.com/restaurant/menu/26/",
    checked: "2026-12-29"
  },
  {
    id: "laguna-garden-paseo",
    hotel: "ラグナガーデンホテル",
    restaurant: "パセオガーデン",
    area: "central",
    city: "宜野湾市真志喜",
    lat: 26.28056,
    lng: 127.73828,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 3000, child: 1500 },
      dinner: null
    },
    priceNote: "欧州＆中華ランチビュッフェ。平日 大人3,000円・小人（6〜12歳）1,500円、土日祝 大人3,500円・小人1,750円、幼児（4・5歳）600円。掲載期間は2026年11月1日〜2027年1月31日",
    hours: "ランチ 11:30〜14:00",
    tags: ["ライブキッチン", "ピザ・パスタ", "宜野湾", "子連れOK"],
    description: "ホテル1階のレストラン。ライブキッチンやピザ、パスタ、カレーなどの欧風・中華料理が並ぶランチビュッフェ。",
    source: "https://www.laguna-garden.jp/restaurants/menu/1531/",
    checked: "2026-12-29"
  },
  {
    id: "laguna-garden-annon",
    hotel: "ラグナガーデンホテル",
    restaurant: "和琉ダイニングあんのん",
    area: "central",
    city: "宜野湾市真志喜",
    lat: 26.28056,
    lng: 127.73828,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 3000, child: 1500 },
      dinner: null
    },
    priceNote: "和食ランチビュッフェ。平日 大人3,000円・小人（6〜12歳）1,500円、土日祝 大人3,500円・小人1,750円、幼児（4・5歳）600円。2027年1月1〜3日は蟹食べ放題の新春ランチ 大人4,000円・小人2,000円・幼児600円",
    hours: "ランチ 11:30〜14:30（公式ページ）／ディナー 17:30〜21:30（最終入店20:30、金・土のみ営業、三線ライブ金・土）",
    tags: ["握り寿司", "天ぷら", "しゃぶしゃぶ", "沖縄料理", "宜野湾"],
    description: "握り寿司、天ぷら、しゃぶしゃぶ、おばんざいなど和食と沖縄料理のランチビュッフェ。金・土曜のディナーでは三線ライブがある。",
    source: "https://www.laguna-garden.jp/restaurants/annon/",
    checked: "2026-12-29"
  },
  {
    id: "yuinchi-nanjo-sanpia",
    hotel: "ユインチホテル南城",
    restaurant: "サンピア",
    area: "south",
    city: "南城市",
    lat: 26.16702,
    lng: 127.76902,
    meals: ["breakfast", "lunch", "dinner"],
    prices: {
      lunch: null,
      dinner: null
    },
    priceNote: "料金は未確認（案内サイトの平均予算は ランチ2,800円・ディナー4,400円。夏季限定の記載を含むため参考値）。ディナーの子ども料金は小学生1,800円・3〜6歳1,200円（掲載時点）",
    hours: "朝食 7:00〜9:30／ランチ 11:30〜14:30（金・土・日・祝のみ）／ディナー 17:30〜22:00（LO 21:00）・水曜定休・90分2部制",
    tags: ["南城", "食べ放題", "宿泊者以外も利用可"],
    description: "レストラン「サンピア」の食べ放題形式の食事。朝食・ランチ・ディナーを提供している。",
    source: "https://gurunavi.com/ja/fbum100/rev/rst",
    checked: "2026-12-11"
  },
  {
    id: "hotel-collective-vision",
    hotel: "ホテルコレクティブ",
    restaurant: "ヴィジョン&エモーション",
    area: "naha",
    city: "那覇市松尾",
    lat: 26.21533,
    lng: 127.68548,
    meals: ["breakfast", "lunch"],
    prices: {
      lunch: { adult: 3800, child: 1400 },
      dinner: null
    },
    priceNote: "ランチ 平日 大人3,800円・小学生1,400円・未就学児無料、土日祝 大人4,500円・小学生1,600円・4〜6歳500円（公式サイト・税込、土日祝は90分制）。一休の2027年ランチプランは平日4,000円・土日祝4,500円のため、予約時に要確認。朝食 大人2,750円・小学生1,100円",
    hours: "朝食 6:30〜10:00（LO 9:30）／ランチ 11:30〜15:00（LO 14:30）・毎日営業",
    tags: ["那覇", "ランチビュッフェ", "朝食ビュッフェ", "4階"],
    description: "4階のレストラン「ヴィジョン&エモーション」でビュッフェ形式の朝食とランチを提供。ディナーは同フロアの別店舗（沖縄シュラスコ＆ワイン LaPLata）。",
    source: "https://hotelcollective.jp/restaurant/visionemotion/",
    checked: "2026-12-29"
  },
  {
    id: "mercure-okinawa-naha",
    hotel: "メルキュールホテル沖縄那覇",
    restaurant: "朝食ビュッフェ（ビストロ ドゥ ラ メール）",
    area: "naha",
    city: "那覇市壺川（壺川駅 徒歩1分）",
    lat: 26.20565,
    lng: 127.67924,
    meals: ["breakfast"],
    prices: {
      lunch: null,
      dinner: null
    },
    priceNote: "朝食ビュッフェは2025年ごろにリニューアル（琉球朝食・洋風メニュー）。料金は未確認（古い記事では単品1,800円）",
    hours: "朝食時間は未確認",
    tags: ["朝食ビュッフェ", "琉球料理", "壺川"],
    description: "朝食ビュッフェをリニューアルし、琉球料理と洋風メニューを用意。",
    source: "https://ryukyushimpo.jp/prtimes/entry-4978969.html",
    checked: "2026-12-11"
  },
  {
    id: "alakuju-okinawa-acousa",
    hotel: "ホテルアラクージュオキナワ",
    restaurant: "カフェ&ダイニング ACOUSA（9階）",
    area: "central",
    city: "浦添市港川",
    lat: 26.26995,
    lng: 127.71453,
    meals: ["breakfast"],
    prices: {
      lunch: null,
      dinner: null
    },
    priceNote: "朝食ビュッフェ 2026年7月1日改定：大人（中学生以上）3,000円・小学生1,500円・3〜6歳850円（税・サ込）。ランチ・ディナーのビュッフェは未確認",
    hours: "朝食 7:00〜10:00",
    tags: ["朝食ビュッフェ", "9階"],
    description: "9階のカフェ&ダイニング ACOUSA で朝食ビュッフェを提供。",
    source: "https://tour.l-tike.com/hotels/domestic/hotel/34133252/",
    checked: "2026-12-11"
  },
  {
    id: "em-wellness-kurashi-hakko",
    hotel: "EMウェルネス 暮らしの発酵ライフスタイルリゾート",
    restaurant: "発酵朝食ビュッフェ",
    area: "central",
    city: "北中城村喜舎場",
    lat: 26.30548,
    lng: 127.79523,
    meals: ["breakfast"],
    prices: {
      lunch: null,
      dinner: null
    },
    priceNote: "朝食ビュッフェは宿泊プランに含まれる形式で、単体の料金は未確認。宿泊プランは1名あたり42,000円〜（学習プラン掲載時）",
    hours: "未確認",
    tags: ["発酵", "朝食ビュッフェ", "宿泊プラン込み"],
    description: "自社農園や提携農家の野菜を使った発酵料理の朝食ビュッフェ。宿泊者向け。",
    source: "https://zaikei.co.jp/releases/2733385/",
    checked: "2026-12-11"
  },
  {
    id: "alivila-hanahana",
    hotel: "ホテル日航アリビラ",
    restaurant: "カジュアルブッフェ ハナハナ",
    area: "central",
    city: "読谷村儀間",
    lat: 26.40901,
    lng: 127.71549,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 3600, child: 1850 },
      dinner: { adult: 6200, child: 3800 }
    },
    priceNote: "ランチ 大人3,600円・小学生1,850円・4歳〜850円。ディナー 大人6,200円・小学生3,800円・4歳〜1,900円（2026年11月1日〜2027年2月28日、ソフトドリンクバー付き）。事前Web予約の60分制アーリー／レイトディナーは大人5,200円（12/24〜1/3除く）。12月29日〜2027年1月2日は年末年始ディナー 大人7,600円・小学生4,600円（いずれも税・サ込）。一休レストランは予約受付を一時休止中（2026-12-14時点）",
    hours: "ランチ 12:00〜14:30／ディナー 17:30〜21:30（L.O.21:00）",
    tags: ["カジュアルビュッフェ", "読谷", "リゾート", "ソフトドリンクバー付き"],
    description: "読谷のリゾートホテルのカジュアルビュッフェ。季節替わりのメニューで、ランチは飲茶・寿司・あぐーしゃぶしゃぶがテーマ。",
    source: "https://www.alivila.co.jp/restaurant/hanahana/",
    checked: "2026-12-14"
  },
  {
    id: "coco-garden-macan-macan",
    hotel: "ココガーデンリゾートオキナワ",
    restaurant: "マカンマカン",
    area: "central",
    city: "うるま市石川伊波",
    lat: 26.42032,
    lng: 127.81948,
    meals: ["breakfast", "lunch", "dinner"],
    prices: {
      lunch: null,
      dinner: null
    },
    priceNote: "料金・時間は未確認。朝食は7:00〜10:00の掲載あり（ホテルの紹介ページ）",
    hours: "朝食 7:00〜10:00（要確認）",
    tags: ["ランチ&ディナーバイキング", "100種以上", "朝食ビュッフェ"],
    description: "レストラン「マカンマカン」で100種以上の料理を楽しめるランチ・ディナーのバイキング。",
    source: "https://yado.knt.co.jp/photo/S470093/?fgid=a2380",
    checked: "2026-12-11"
  },
  {
    id: "grand-mercure-zanpa-sensoriel",
    hotel: "グランドメルキュール沖縄残波岬リゾート",
    restaurant: "ル・サンソリエル",
    area: "central",
    city: "読谷村宇座（残波岬）",
    lat: 26.43501,
    lng: 127.71837,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 3600, child: 2000 },
      dinner: null
    },
    priceNote: "ランチビュッフェ 大人3,600円・小学生2,000円・幼児1,000円（税込・3歳未満無料）。宿泊者向けオールインクルーシブとは別料金。HIS経由で10%オフのプランあり（12/31まで）",
    hours: "ランチ 12:00〜14:00（最終入店 13:30）",
    tags: ["ランチビュッフェ", "オーシャンビュー", "アルコール飲み放題プランあり"],
    description: "2階のビュッフェレストラン「ル・サンソリエル」。ランチビュッフェはアルコールを含むプランも。",
    source: "https://www.his-j.com/okinawa/op/activity/detail/?opid=4205",
    checked: "2026-12-11"
  },
  {
    id: "kariyushi-beach-wahoman",
    hotel: "沖縄かりゆしビーチリゾート・オーシャンスパ",
    restaurant: "THE DINING 暖琉満菜",
    area: "west",
    city: "恩納村名嘉真",
    lat: 26.52595,
    lng: 127.93005,
    meals: ["breakfast", "dinner"],
    prices: {
      lunch: null,
      dinner: null
    },
    priceNote: "ディナーの料金は未確認。4〜5歳は別途料金（現地払い）。3歳以下無料",
    hours: "朝食 6:30〜10:00（最終入店 9:30）／ディナー（和洋中ビュッフェ・ウィングタワー1F）18:00〜21:30（LO 21:00）",
    tags: ["和洋中ビュッフェ", "沖縄料理", "朝食ビュッフェ"],
    description: "朝食は沖縄料理を含む100種以上。ディナーは和洋中のビュッフェで、バーベキューバイキングも同じ時間帯。",
    source: "https://www.his-j.com/okinawa/op/activity/detail/?opid=6651",
    checked: "2026-12-11"
  },
  {
    id: "anacrowneplaza-uruma-hills",
    hotel: "ANAクラウンプラザリゾート沖縄うるまヒルズ by IHG",
    restaurant: "",
    area: "central",
    city: "うるま市石川山城",
    lat: 26.41477,
    lng: 127.79255,
    meals: ["breakfast"],
    prices: {
      lunch: null,
      dinner: null
    },
    priceNote: "朝食ビュッフェは有料（宿泊者向け）。料金は未確認",
    hours: "朝食 7:00〜10:00",
    tags: ["朝食ビュッフェ", "琉球×アジア料理", "宿泊者向け"],
    description: "朝食ビュッフェを毎日7:00〜10:00に提供。館内には琉球料理と多国籍料理のオールデイダイニングもある。",
    source: "https://www.jalan.net/yad395024/",
    checked: "2026-12-11"
  },
  {
    id: "loisir-naha-fontaine",
    hotel: "ロワジールホテル＆スパタワー那覇",
    restaurant: "オールデイダイニング フォンテーヌ",
    area: "naha",
    city: "那覇市西3-2-1",
    lat: 26.21373,
    lng: 127.6665,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 3500, child: 1500 },
      dinner: null
    },
    priceNote: "北海道ランチビュッフェは2027年1月31日まで。平日 大人3,500円・小学生1,500円、土日祝 大人3,900円・小学生1,500円、シニア（65歳〜）・未就学児の料金あり。ランチ限定の飲み放題1,800円。2027年1月1〜3日は新春ランチビュッフェ 大人4,400円・小学生1,800円・未就学児500円（11:30〜14:45、90分制）",
    hours: "平日 11:30〜14:30（LO 14:00）／土日祝 11:30〜14:45（LO 14:30・90分制）",
    tags: ["テーマ変更", "北海道素材", "いくら", "飲み放題あり"],
    description: "ホテル1階のオールデイダイニング。北海道素材を中心にテーマを変えながらランチビュッフェを展開している。",
    source: "https://www.loisir-naha.com/restaurant/menu/359/",
    checked: "2026-12-29"
  },
  {
    id: "pacific-hotel-ryutan",
    hotel: "パシフィックホテル沖縄",
    restaurant: "ガーデンレストラン竜潭",
    area: "naha",
    city: "那覇市西3-6-1",
    lat: 26.21644,
    lng: 127.66805,
    meals: ["breakfast", "lunch", "dinner"],
    prices: {
      lunch: { adult: 2860, child: 1650 },
      dinner: { adult: 3300, child: 1650 }
    },
    priceNote: "朝食 大人2,310円・小人（6〜12歳）1,210円。幼児（5歳まで）550円、3名まで無料。適用期間の記載なし",
    hours: "朝食 7:00〜10:00（LO 9:30）／ランチ 11:30〜14:30（LO 14:00）／ディナー 17:30〜22:00（LO 21:30）",
    tags: ["朝昼夕ビュッフェ", "一日中ビュッフェ", "那覇空港から車で約10分"],
    description: "朝・昼・夕の一日中ビュッフェスタイルのガーデンレストラン。",
    source: "https://pacifichotel.jp/restaurant-top/ryuutan/",
    checked: "2026-12-29"
  },
  {
    id: "yugaf-lunch-shinsaishin",
    hotel: "ホテルゆがふいんおきなわ",
    restaurant: "心彩身（ランチビュッフェ）",
    area: "north",
    city: "名護市宮里",
    lat: 26.59353,
    lng: 127.96564,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 2200, child: 990 },
      dinner: null
    },
    priceNote: "平日（月〜金・祝日は祝日料金）大人2,200円・小学生990円、土日祝 大人2,750円・小学生1,100円。未就学児無料。税・サ込。2026年12月30日〜2027年1月3日は大人2,750円・小学生1,100円",
    hours: "ランチ 11:30〜14:30（LO 14:00）",
    tags: ["やんばるの島野菜", "しゃぶしゃぶ", "土日祝は寿司", "ブルーシール"],
    description: "やんばるの島野菜や魚介、しゃぶしゃぶ、デザートが並ぶランチビュッフェ。",
    source: "https://www.yugaf.com/restaurants/lunch/",
    checked: "2026-12-29"
  },
  {
    id: "moonbeach-corallo",
    hotel: "ザ・ムーンビーチ ミュージアムリゾート",
    restaurant: "オールデイダイニング コラーロ",
    area: "west",
    city: "国頭郡恩納村前兼久1203",
    lat: 26.45113,
    lng: 127.803,
    meals: ["breakfast", "lunch", "dinner"],
    prices: {
      lunch: { adult: 3500, child: 1750 },
      dinner: { adult: 6000, child: 3000 }
    },
    priceNote: "朝食 大人3,000円・小学生1,500円（税サ込）。未就学児の料金の記載なし。適用期間の記載なし",
    hours: "朝食 7:00〜9:30／ランチ 11:30〜14:00／ディナー 18:00〜21:30（LO 21:00）",
    tags: ["和食・洋食・中華・琉球料理", "ビュッフェスタイル", "オールデイ"],
    description: "和食、洋食、中華、琉球料理を揃えたオールデイダイニング。朝・昼・夜ともビュッフェスタイル。",
    source: "https://www.moonbeach.co.jp/restaurant/corallo/",
    checked: "2026-12-29"
  },
  {
    id: "strata-naha-cafe",
    hotel: "ホテル ストレータ 那覇",
    restaurant: "カフェ ストレータ",
    area: "naha",
    city: "那覇市牧志1-19-8",
    lat: 26.21899,
    lng: 127.6843,
    meals: ["breakfast", "lunch"],
    prices: {
      lunch: { adult: 2310, child: null },
      dinner: null
    },
    priceNote: "ランチ（平日）大人2,310円、週末は2,410円（税込）。子ども：0〜6歳はビュッフェ無料、7〜12歳はキッズメニュー1,100円（ビュッフェ付き）。朝食ビュッフェ（彩りの朝時間）は大人2,650円、7〜12歳1,300円、0〜6歳無料。ランチは2時間制、4名以上は電話予約",
    hours: "朝食 7:00〜10:30（LO 10:00）／ランチ 11:30〜15:00 月〜水（フードLO 14:00）、11:30〜18:00 木〜日（LO 14:00・カフェ17:30）",
    tags: ["朝食ビュッフェ", "ランチビュッフェ", "沖縄料理", "前菜7種"],
    description: "1階のカフェ。沖縄料理を含む朝食ビュッフェと、前菜・サラダ・スープが並ぶランチビュッフェ（メインは季節替わりの6種から選択）。",
    source: "https://www.tablecheck.com/ja/shops/strata-naha-ayanumui/reserve",
    checked: "2026-12-11"
  },
  {
    id: "busena-terrace-latida",
    hotel: "ザ・ブセナテラス",
    restaurant: "カフェテラス ラ・ティーダ",
    area: "north",
    city: "名護市喜瀬（部瀬名岬）",
    lat: 26.54132,
    lng: 127.93479,
    meals: ["dinner"],
    prices: {
      lunch: null,
      dinner: { adult: 8200, child: 4100 }
    },
    priceNote: "「Celebration Buffet」（2026年12月1日〜2027年1月15日）大人8,200円・小学生4,100円。12月30日〜2027年1月3日は大人10,600円・小学生5,300円（税・サ込）。2027年1月16日〜3月31日は「北欧ブッフェ」大人8,200円（子ども料金の記載なし）",
    hours: "ディナー 17:00〜21:00",
    tags: ["リゾート", "ローストビーフ", "期間限定フェアあり", "北部"],
    description: "ノースタワー2階のカフェテラス。1月15日まではローストビーフなどが並ぶ祝祭テーマ、1月16日〜3月31日は北欧料理がテーマのディナービュッフェ。",
    source: "https://www.terrace.co.jp/busena/restaurants_bars/menu/menu_55797.php",
    checked: "2026-12-29"
  },
  {
    id: "hewitt-resort-naha-masan",
    hotel: "ヒューイットリゾート那覇",
    restaurant: "グリルレストラン MASAN",
    area: "naha",
    city: "那覇市（13階）",
    lat: 26.2180737,
    lng: 127.695838,
    meals: ["lunch"],
    prices: { lunch: { adult: 3300, child: 1650 }, dinner: null },
    priceNote: "ランチ 大人3,300円・小学生以下1,650円（税込）、未就学児無料。曜日限定メニューあり（月：海老フライ、水：天ぷら、木・金：握り寿司）",
    hours: "ランチ 11:30〜14:30（LO 14:00）・火曜定休",
    tags: ["13階", "パノラマビュー", "ライブキッチン"],
    description: "13階のグリルレストラン。2026年4月からライブキッチン中心のランチビュッフェを提供。",
    source: "https://hewitt-resort.com/naha/restaurant/masan/",
    checked: "2026-12-14"
  },
  {
    id: "southwest-grand-long-vacation",
    hotel: "サウスウエストグランドホテル",
    restaurant: "A LONG VACATION.",
    area: "naha",
    city: "那覇市（要確認）",
    lat: 26.2157755,
    lng: 127.6837619,
    meals: ["breakfast"],
    prices: { lunch: null, dinner: null },
    priceNote: "朝食ビュッフェ 大人4,500円・12歳以上2,250円・小学生未満無料（公式LINE掲載）。ちゅらとく掲載の料金（4,950円・WEB 3,500円）とは差があるため要確認",
    hours: "朝食 7:00〜10:30（LO 10:00）",
    tags: ["朝食ビュッフェ", "80種類以上", "スパークリングワイン"],
    description: "1階のカフェ「A LONG VACATION.」の朝食ビュッフェ。沖縄食材の料理が80種類以上。",
    source: "https://page.line.me/971dsded/showcase/1507189211021196",
    checked: "2026-12-14"
  },
  {
    id: "seragaki-sunmarina-ocean-dining-fuuniwa",
    hotel: "琉球温泉瀬長島ホテル",
    restaurant: "OCEAN DINING 風庭",
    area: "south",
    city: "豊見城市字瀬長174-5",
    lat: 26.176284,
    lng: 127.641466,
    meals: ["lunch", "dinner"],
    prices: { lunch: { adult: 4000, child: null }, dinner: { adult: 5700, child: null } },
    priceNote: "ちゅらとく掲載（2026-12-01〜2027-01-31）。ランチ「豪華ビュッフェ」「冬の食材ランチビュッフェ」は大人4,000円〜（WEB予約3,400円〜）。12/30〜1/3は年末年始限定ビュッフェ4,500円〜（WEB3,900円〜）、90分2部制。ディナーは5,700円〜（プレミアムディナー）。2026年12月18日〜2027年1月31日はお子様無料キャンペーン（11歳以下は平日無料・土日祝半額、ランチ大人4,000円〜・WEB3,800円〜）。子ども料金は未掲載。公式未確認（2026-12-29 ちゅらとくで確認）",
    hours: "ランチ 11:30〜15:00（LO 14:30）／ディナー 18:00〜21:30（LO 21:00）",
    tags: ["黒毛和牛ステーキ", "イセエビ鉄板焼き", "ホテル1階"],
    description: "ホテル1階「OCEAN DINING 風庭」。冬の食材を使ったランチビュッフェ（12/1〜1/31、年末年始は限定ビュッフェ）とディナーのプランを掲載中。",
    source: "https://www.churatoku.net/restaurant/details/event_list.aspx?hotel_num=2315&rstid=1233",
    checked: "2026-12-29"
  },
  {
    id: "aquasense-chinese-bonfire",
    hotel: "アクアセンスホテル＆リゾート",
    restaurant: "琉球チャイニーズ Bon Fire",
    area: "naha",
    city: "那覇市（要確認）",
    lat: 26.4581219,
    lng: 127.8118835,
    meals: ["lunch"],
    prices: { lunch: { adult: null, child: 1800 } },
    priceNote: "ランチビュッフェ（予約サイト掲載）。小学生1,800円（税別サ込）、4〜6歳550円、中学生以上は大人料金。大人料金は未確認（ちゅらとく掲載は3,190円・WEB 2,900円）",
    hours: "ランチ 11:30〜15:00（LO 14:30）",
    tags: ["中華", "ランチビュッフェ", "個室あり"],
    description: "中華レストラン「琉球チャイニーズ Bon Fire」のランチビュッフェ。8名以上は店舗へ問い合わせ。",
    source: "https://www.tablecheck.com/shops/aquasense-bonfire/reserve",
    checked: "2026-12-14"
  },
  {
    id: "infinisys-naha-avance",
    hotel: "インフィニシス 那覇 首里城 by ヒューイットリゾート",
    restaurant: "オールデイダイニング アヴァンセ",
    area: "naha",
    city: "那覇市首里（要確認）",
    lat: 26.2192723,
    lng: 127.7067672,
    meals: ["breakfast", "lunch"],
    prices: {
      lunch: { adult: 3500, child: 1500 },
      dinner: null
    },
    priceNote: "ランチ 平日 大人3,500円・6〜12歳1,500円・4〜5歳500円、土日祝 大人4,000円・6〜12歳1,500円・4〜5歳500円。朝食 大人2,800円・6〜12歳1,200円・4〜5歳600円（いずれも税サ込、2026年12月 公式サイト）",
    hours: "朝食 7:00〜10:00（L.O.9:30）／ランチ 11:30〜15:00（L.O.14:00）・火〜日曜営業",
    tags: ["首里城", "沖縄食材", "ビュッフェ"],
    description: "2026年7月開業のホテル内オールデイダイニング「アヴァンセ」。沖縄の食材を使ったビュッフェを提供。",
    source: "https://infinisis.jp/",
    checked: "2026-12-29"
  },
  {
    id: "regal-resort-okinawa-chatan-aurdia",
    hotel: "リーガロイヤルリゾート沖縄 北谷",
    restaurant: "GRILL & DINING AURDIA",
    area: "central",
    city: "北谷町（要確認）",
    lat: 26.3169503,
    lng: 127.7577311,
    meals: ["breakfast", "lunch"],
    prices: {
      lunch: { adult: 3859, child: 1930 },
      dinner: null
    },
    priceNote: "ランチビュッフェ 大人3,859円・小学生1,930円・4歳以上の幼児1,012円、朝食ビュッフェ 大人4,428円・小学生2,214円・幼児1,012円（公式サイト 2026年12月時点。3歳以下は大人1名につき1名無料）。ディナーはアラカルト・コース",
    hours: "朝食 7:00〜10:30／ランチ 11:30〜15:00／ティータイム 15:00〜17:30／ディナー 17:30〜21:30（一休掲載・不定休）",
    tags: ["ローストビーフ", "朝食ビュッフェ", "1階"],
    description: "1階のオールデイダイニング。ローストビーフのカッティングが人気のランチビュッフェ。",
    source: "https://www.rihga.co.jp/okinawa-chatan/restaurant",
    checked: "2026-12-29"
  },
  {
    id: "okinawa-grand-mer-dress-diner",
    hotel: "オキナワグランメールリゾート",
    restaurant: "ドレスダイナー",
    area: "west",
    city: "要確認",
    lat: 26.3150882,
    lng: 127.8111874,
    meals: ["breakfast", "dinner"],
    prices: { lunch: null, dinner: { adult: 3500, child: null } },
    priceNote: "ディナー 大人3,500円（第三者掲載、要確認）。年末年始のディナーは4,700円（ちゅらとく掲載）。朝食は7:00〜10:30",
    hours: "朝食 7:00〜10:30／ディナー 18:00〜22:00（最終入店21:00）",
    tags: ["焼きたてステーキ", "沖縄料理", "1階"],
    description: "1階のドレスダイナー。朝食とディナーのビュッフェで、沖縄料理や焼きたてのパンが並ぶ。",
    source: "https://www.tablecheck.com/en/okinawa-grandmer-dressdiner",
    checked: "2026-12-14"
  },
  {
    id: "hiyori-ocean-hillside-grill",
    hotel: "HIYORIオーシャンリゾート沖縄",
    restaurant: "Hillside Grill Restaurant",
    area: "west",
    city: "国頭郡恩納村中泊1055-1",
    lat: 26.4428087,
    lng: 127.8056461,
    meals: ["lunch"],
    prices: { lunch: { adult: 3600, child: null }, dinner: null },
    priceNote: "ランチ 3,600円（税込・サービス料別、予約サイト掲載）。形式がビュッフェかセットか要確認（ちゅらとく掲載は4,400円）",
    hours: "ランチ 11:30〜14:30",
    tags: ["オーシャンビュー", "イタリアン・テックスメックス"],
    description: "全席オーシャンビューのグリルレストラン。ランチのビュッフェ形式は要確認。",
    source: "https://www.tablecheck.com/en/shops/okinawa-hiyoriocean-hillsidegrill/reserve",
    checked: "2026-12-14"
  },
  {
    id: "orion-naha-beer-dining",
    hotel: "琉球オリオンホテル那覇国際通り",
    restaurant: "THE ORION BEER DINING",
    area: "naha",
    city: "那覇市安里1-2-21",
    lat: 26.218567,
    lng: 127.693721,
    meals: ["breakfast", "lunch"],
    prices: { lunch: { adult: 3500, child: 1750 }, dinner: null },
    priceNote: "公式（2026-12-29確認・税込）。ランチビュッフェは平日3,500円、土日祝4,000円（子ども6〜12歳は平日1,750円・土日祝2,000円、5歳以下無料）。朝食ビュッフェ7:00〜10:30は大人2,800円・6〜12歳1,400円。2026年12月30日〜2027年1月3日は年末年始スペシャルランチビュッフェ「ゆく寿司くる寿司」大人5,000円・6〜12歳2,500円（生ビールフリーフロー＋1,500円）",
    hours: "朝食 7:00〜10:30（LO 10:00）／ランチ 12:00〜15:00（LO 14:30）",
    tags: ["炭火グリル", "ビアダイニング"],
    description: "ビアダイニング。炭火焼きの肉をシェフがテーブルを回って提供するランチビュッフェ。年末年始は寿司を加えたスペシャルランチ。",
    source: "https://ryukyuorion.kenhotels.com/restaurant/",
    checked: "2026-12-29"
  },
  {
    id: "jal-city-naha-bonapetit",
    hotel: "ホテルJALシティ那覇",
    restaurant: "ボナペティ",
    area: "naha",
    city: "那覇市（要確認）",
    lat: 26.2156903,
    lng: 127.6860214,
    meals: ["lunch"],
    prices: { lunch: { adult: 3800, child: 1000 }, dinner: null },
    priceNote: "公式（2026-12-29確認・税サ込）。「フランスフェア」は2026年12月31日まで、2027年1月1日〜3月31日は「北海道フェア」で料金は同じ。大人は平日3,800円・土日祝4,500円（90分制、One Harmony会員は各3,420円・4,050円）。小学生1,000円、幼児（4歳以上）500円、シニア（65歳以上）平日3,300円（12月は土日祝4,000円）。土日祝はワイン類飲み放題付きで、2027年1〜3月は毎月1〜7日の平日も飲み放題付き",
    hours: "ランチ 11:30〜14:30（LO 14:00）・年中無休",
    tags: ["ランチバイキング", "テーマ変更"],
    description: "レストラン「ボナペティ」のランチバイキング。12月31日までは「フランスフェア」、2027年1月1日〜3月31日は海鮮丼やジンギスカンが並ぶ「北海道フェア」。",
    source: "https://www.naha.jalcity.co.jp/7306/",
    checked: "2026-12-29"
  },
  {
    id: "kahu-fucha-the-orange",
    hotel: "カフーリゾートフチャクコンド・ホテル",
    restaurant: "Wine & Dining The Orange",
    area: "west",
    city: "恩納村（要確認）",
    lat: 26.4567718,
    lng: 127.8117576,
    meals: ["lunch"],
    prices: { lunch: null, dinner: null },
    priceNote: "ランチ料金は未確認（ちゅらとく掲載は2,860円・WEB 2,700円、要確認）。パスタ・リゾットは注文式、前菜・デザート・ドリンクはビュッフェ",
    hours: "ランチ 11:30〜15:00（第三者掲載、要確認）／ディナー 18:00〜23:00（公式英語版）",
    tags: ["ローストビーフ", "パスタ・リゾット", "海を望むテラス"],
    description: "ワイン&ダイニング。ランチは前菜・デザート・ドリンクのビュッフェにパスタ・リゾットの注文式を組み合わせる。",
    source: "https://www.kafuu-okinawa.jp/en/restaurant/",
    checked: "2026-12-14"
  },
  {
    id: "hyatt-regency-seragaki-cellare",
    hotel: "ハイアット リージェンシー 瀬良垣アイランド 沖縄",
    restaurant: "オールデイダイニング セラーレ",
    area: "west",
    city: "恩納村（要確認）",
    lat: 26.5120024,
    lng: 127.8689248,
    meals: ["lunch"],
    prices: { lunch: null, dinner: null },
    priceNote: "週末ランチビュッフェの料金は未確認（ちゅらとく掲載は5,566円・WEB 3,980円、要確認）。予約はオールデイダイニング セラーレの予約ページから",
    hours: "未確認",
    tags: ["週末ランチビュッフェ", "季節フェア"],
    description: "オールデイダイニング「セラーレ」。週末のランチビュッフェを提供（季節フェアあり）。",
    source: "https://www.hyatt.com/hyatt-regency/ja-JP/okaro-hyatt-regency-seragaki-island-okinawa/dining",
    checked: "2026-12-14"
  },
  {
    id: "jr-kyushu-blossom-naha-barbaresco",
    hotel: "JR九州ホテル ブラッサム那覇",
    restaurant: "BARBARESCO 37",
    area: "naha",
    city: "那覇市（要確認）",
    lat: 26.2173462,
    lng: 127.6878124,
    meals: ["breakfast"],
    prices: { lunch: null, dinner: null },
    priceNote: "朝食は和洋ビュッフェ（窯焼きピザ・パスタを含む、沖縄・九州の食材）。料金は未確認。ちゅらとくの昼のピッツァ＆パスタ食べ放題は公式未確認",
    hours: "朝食 6:30〜10:00／ランチ 11:30〜15:00（第三者掲載）／ディナー 17:00〜22:00（第三者掲載）",
    tags: ["和洋ビュッフェ", "窯焼きピザ", "1階"],
    description: "1階のトラットリア。朝食は和洋ビュッフェで、窯焼きピザやパスタを提供。",
    source: "https://www.jrk-hotels.co.jp/Naha/",
    checked: "2026-12-14"
  },
  {
    id: "anteroom-naha-meals",
    hotel: "ホテル アンテルーム 那覇",
    restaurant: "ANTEROOM MEALS",
    area: "naha",
    city: "那覇市（要確認）",
    lat: 26.2256728,
    lng: 127.6792537,
    meals: ["breakfast"],
    prices: { lunch: null, dinner: null },
    priceNote: "朝食ビュッフェ（7:00〜10:30・宿泊者以外も利用可）。2,700円、前日までの予約で2,480円（税サ込、公式サイト）。ランチのパスタ・リゾット食べ放題は注文式のため対象外",
    hours: "朝食 7:00〜10:30",
    tags: ["朝食ビュッフェ", "港が見える"],
    description: "2階のレストラン「ANTEROOM MEALS」の朝食ビュッフェ。海沿いの眺め。",
    source: "https://www.uds-hotels.com/anteroom/naha/restaurant/",
    checked: "2026-12-29"
  },
  {
    id: "courtyard-okinawa-shioka",
    hotel: "コートヤード・バイ・マリオット沖縄リゾート",
    restaurant: "Shioka（潮香）",
    area: "west",
    city: "名護市喜瀬（要確認）",
    lat: 26.53633,
    lng: 127.945266,
    meals: ["breakfast", "lunch"],
    prices: { lunch: null, dinner: null },
    priceNote: "2026年9月から週末限定のランチビュッフェ（世界各国の料理・カービング・アジアンヌードル）。料金は公式未確認（ちゅらとく掲載は6,000円・WEB 3,800円、要確認）",
    hours: "ランチ 12:00〜15:00（公式英語版）",
    tags: ["週末ランチビュッフェ", "ビーチフロント", "朝食ビュッフェ"],
    description: "ビーチフロントのオールデイダイニング「Shioka（潮香）」。週末限定のランチビュッフェ。",
    source: "https://www.marriott.com/ja/hotels/okacr-courtyard-okinawa-resort/dining/",
    checked: "2026-12-14"
  },
  {
    id: "hotel-sansui-naha-hanagusuku",
    hotel: "HOTEL SANSUI NAHA 琉球温泉 波之上の湯",
    restaurant: "琉球ダイニング はなぐすく 端城",
    area: "naha",
    city: "那覇市辻2-25-1",
    lat: 26.2186637,
    lng: 127.6695901,
    meals: ["breakfast", "lunch"],
    prices: { lunch: null, dinner: null },
    priceNote: "朝食は「ぬちぐすい琉球王朝ビュッフェ」。料金は未確認（ちゅらとく掲載は朝食2,500円・WEB 2,200円、昼土日祝2,800円、要確認）",
    hours: "未確認",
    tags: ["琉球料理", "朝食ビュッフェ", "温泉"],
    description: "1階の琉球ダイニング。琉球王朝ビュッフェ形式の朝食が特徴（ブログ掲載）。",
    source: "https://www.jalan.net/yad353760/blog/",
    checked: "2026-12-14"
  },
  {
    id: "orion-motobu-brasserie",
    hotel: "オリオンホテル モトブ リゾート＆スパ",
    restaurant: "The Orion Brasserie & Table",
    area: "north",
    city: "国頭郡本部町",
    lat: 26.6984199,
    lng: 127.879535,
    meals: ["breakfast", "lunch", "dinner"],
    prices: {
      lunch: { adult: 4000, child: 2000 },
      dinner: { adult: 7500, child: 3500 }
    },
    priceNote: "公式料金（税サ込、20歳以上はオリオンビール飲み放題込み）：朝食 大人4,300円・小学生2,300円、ランチ 大人4,000円・小学生2,000円・4〜6歳1,200円、カフェ 1,500円、ディナー 大人7,500円・中学生〜19歳6,500円・小学生3,500円・4〜6歳1,600円。2026年12月24日〜2027年1月3日のディナーは特別メニューで大人8,000円・小学生3,500円。2026年5月1日リニューアル（旧名 All-day Dining SIRIUS）",
    hours: "朝食 6:30〜10:00／ランチ 11:30〜14:30／カフェ 14:00〜16:30／ディナー 17:00〜21:00",
    tags: ["ビュッフェ", "琉球クレオール", "一日中利用可"],
    description: "一日中利用できるビュッフェ。「Ryukyu Creole style」をコンセプトに2026年5月にリニューアル。",
    source: "https://www.okinawaresort-orion.com/restaurant/brasserie/",
    checked: "2026-12-29"
  },
  {
    id: "grand-view-garden-dokou",
    hotel: "ホテルグランビューガーデン沖縄",
    restaurant: "琉旬彩食 土煌（ドコウ）豊崎店",
    area: "south",
    city: "豊見城市豊崎（要確認）",
    lat: 26.1604693,
    lng: 127.6526423,
    meals: ["lunch"],
    prices: { lunch: { adult: 2500, child: 1750 }, dinner: null },
    priceNote: "12月の週替わりランチバイキング（2027年1月3日の週まで）：大人2,500円・7〜11歳1,750円・4〜6歳1,250円・3歳750円（税込、公式12月PDF）。2027年1月分の料金・メニューは公式サイト未掲載（2026-12-29時点）。定休日は火・水",
    hours: "ランチ 11:30〜14:30（最終入店 14:00）／ディナー 17:00〜21:00（LO 20:30、月火水は要予約）・定休日 火・水（公式）",
    tags: ["月替わりランチ", "バイキング", "オーシャンビュー"],
    description: "ホテルグランビューガーデン沖縄1階「土煌（ドコウ）」の週替わりランチバイキング。にぎり寿司やちゃんぷるーなどが毎日並び、メインは週ごとに替わる。",
    source: "https://granview.co.jp/garden-okinawa/menu/lunch_12.pdf",
    checked: "2026-12-29"
  },
  {
    id: "mahaina-marsen",
    hotel: "ホテルマハイナ ウェルネスリゾートオキナワ",
    restaurant: "マーセン",
    area: "north",
    city: "本部町山川（海洋博公園の向かい）",
    lat: 26.68299,
    lng: 127.88202,
    meals: ["dinner"],
    prices: {
      lunch: null,
      dinner: { adult: 4500, child: 1800 }
    },
    priceNote: "ディナー 大人4,500円・小学生1,800円・未就学児無料（税サ込・90分制、ソフトドリンク付き）。アルコール飲み放題は1,500円または2,500円を追加（2026年12月 公式サイト）",
    hours: "ディナー 18:00〜22:00（L.O.21:00）",
    tags: ["ライブキッチン", "ステーキ", "子連れOK", "美ら海水族館近く"],
    description: "2026年7月に夕食を一新したビュッフェレストラン。焼きたてステーキやタコス、ポキ丼など50種類以上が並ぶ。",
    source: "https://www.mahaina.co.jp/restaurant/marsen/dinner/",
    checked: "2026-12-29"
  },
  {
    id: "hilton-miyakojima-azure",
    hotel: "ヒルトン沖縄宮古島リゾート",
    restaurant: "オールデイダイニング アジュール",
    area: "islands",
    city: "宮古島市平良久貝（トゥリバー地区）",
    lat: 24.801,
    lng: 125.25962,
    meals: ["dinner"],
    prices: {
      lunch: null,
      dinner: { adult: 6900, child: 3450 }
    },
    priceNote: "「ウィンターディナービュッフェ」（2026年12月7日〜2027年3月7日）大人6,900円・6〜12歳3,450円、宮古島在住者は大人5,500円・6〜12歳2,750円。12月28日〜1月3日は年末年始ディナービュッフェ 大人10,000円・6〜12歳5,000円（いずれも税サ込）",
    hours: "ディナー 17:30〜21:00（L.O.20:00）。12/31・1/1は2部制（17:00〜19:00／19:30〜21:30）",
    tags: ["宮古島", "ローストビーフ", "期間限定フェアあり", "リゾート"],
    description: "1階のオールデイダイニング。冬はローストビーフやラム肉の煮込みなどが並び、年末年始は宮古牛と紅ズワイガニも加わる。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5607016.html",
    checked: "2026-12-29"
  },
  {
    id: "fusaki-ishigaki-bold-kitchen",
    hotel: "フサキビーチリゾート ホテル&ヴィラズ",
    restaurant: "ISHIGAKI BOLD KITCHEN",
    area: "islands",
    city: "石垣市新川",
    lat: 24.37206,
    lng: 124.11565,
    meals: ["breakfast", "lunch", "dinner"],
    prices: {
      lunch: { adult: 4300, child: 3000 },
      dinner: { adult: 6500, child: 4550 }
    },
    priceNote: "ディナー 大人6,500円・7〜12歳4,550円・4〜6歳3,250円、朝食 大人3,800円・7〜12歳2,660円・4〜6歳1,900円。ランチは期間限定営業で、次回は2027年1月1〜3日のお正月ランチ 大人4,300円・7〜12歳3,000円・4〜6歳2,150円（いずれも税サ込、ランチ・ディナーは3歳以下無料、2026年12月 公式サイト）",
    hours: "朝食 6:30〜10:30（最終入店9:30）／ランチ 12:00〜15:00（90分制・期間限定）／ディナー 17:30〜21:30（最終入店19:30）",
    tags: ["石垣島", "世界の料理", "ライブキッチン", "リゾート"],
    description: "石垣島のリゾートにあるビュッフェレストラン。世界の料理をそろえ、夜はピザやパスタ、グリル料理をライブキッチンで仕上げる。",
    source: "https://ishigaki-bold-kitchen.com/",
    checked: "2026-12-29"
  }
];

window.AREAS = { naha: "那覇", south: "南部", central: "中部", west: "西海岸（恩納村など）", north: "北部", islands: "離島" };

window.MEALS = { breakfast: "朝食", lunch: "ランチ", dinner: "ディナー" };
