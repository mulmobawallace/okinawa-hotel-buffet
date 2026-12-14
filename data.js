/*
 * 沖縄ホテルビュッフェ データ
 * ------------------------------------------------------------
 * 1件追加するときは、下の配列にオブジェクトを1つ足すだけでOKです。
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
    priceNote: "土日祝ランチのフルビュッフェ大人4,400円・6〜12歳2,700円・4〜5歳1,000円（税サ込・90分制）。平日はプリフィクス式のハーフビュッフェ大人3,850円（2026年11月1日〜2027年1月29日の冬メニュー）。12月23〜25日はクリスマスランチビュッフェ大人5,000円。2026年12月30日〜2027年1月3日は年末年始ビュッフェ（ランチ大人5,000円、ディナー大人10,000円・フリードリンク付、1/1・2は朝食ビュッフェ大人4,500円）",
    hours: "ランチ 11:30〜15:00（L.O.14:00）",
    tags: ["駅近", "ローストビーフ", "期間限定フェアあり", "県産食材"],
    description: "7階のオールデイダイニング。冬は地中海料理に県産食材を合わせたランチで、年末年始（12/30〜1/3）は初開催のディナービュッフェも予定。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5576731.html",
    checked: "2026-12-07"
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
    priceNote: "2026年11月4日〜12月25日「アーリークリスマス」：ランチ平日大人4,000円・土日祝4,500円、ディナー平日5,500円・土日祝6,000円（子ども6〜11歳は別料金、税サ込・90分制）。12月23〜25日はXmasスペシャルランチ大人5,000円",
    hours: "ランチ 11:30〜15:00／ディナー 18:00〜21:30（ディナーは月・火・水休み）",
    tags: ["ライブキッチン", "老舗ホテル", "子連れOK"],
    description: "ライブキッチンが人気の本格ビュッフェ。12月25日まではクリスマス仕様のメニューで営業。",
    source: "https://restaurant.ikyu.com/104761/plan12870816",
    checked: "2026-11-30"
  },
  {
    id: "southgate-sail-kitchen",
    hotel: "サウスゲートホテル沖縄",
    restaurant: "The Sail Kitchen",
    area: "naha",
    city: "那覇市前島（美栄橋駅から徒歩約6分）",
    lat: 26.2238,
    lng: 127.68389,
    meals: ["lunch", "dinner"],
    prices: {
      lunch: { adult: 3800, child: 1900 },
      dinner: { adult: 5000, child: null }
    },
    priceNote: "ランチ平日大人3,800円・土日祝3,900円、子ども（6歳〜小学生）平日1,900円・土日祝1,950円（税込／TableCheck 2026年12月時点。6歳未満無料）。ディナー5,000円〜は予約サイトの目安で、公式ページではディナーはコース・アラカルト表記（ディナービュッフェの有無は要確認）。12月24・25日は7F THE OCEAN ROOMで30組限定クリスマスファミリービュッフェ（大人8,500円・フリードリンク付）",
    hours: "ランチ 11:30〜15:30（L.O.14:00）／ディナー 17:00〜22:00（L.O.21:00）（公式サイト）",
    tags: ["オールデイビュッフェ", "世界の料理", "駐車場あり"],
    description: "世界各国の料理が並ぶオールデイビュッフェ。ビュッフェに加えてオーダー式の料理も選べる。",
    source: "https://www.tablecheck.com/ja/southgatehotel-thesailkitchen",
    checked: "2026-12-07"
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
    priceNote: "2026年11月28日〜2027年2月8日「冬の美食 -Winter Harmony-」：ランチ平日大人3,900円・土休日4,500円、ディナー平日5,500円・土休日6,000円（税・サ込）。12月24・25日はクリスマスビュッフェ（ディナー大人7,000円・90分制）、12/31〜1/3は特別料金。2027年1月12〜14日は設備点検のため営業時間変更",
    hours: "ランチ 11:30〜15:00（L.O.14:30）／ディナー 17:30〜21:30（L.O.21:00）",
    tags: ["オーシャンビュー", "季節フェア", "県産食材"],
    description: "季節ごとにテーマを変えるビュッフェフェアを開催。冬は「Winter Harmony」、クリスマス2日間は特別ビュッフェ。",
    source: "https://www.princehotels.co.jp/ginowan/plan/jinon/2026season-buffet_winter",
    checked: "2026-12-14"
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
    priceNote: "2026年11月10日〜2027年3月8日「和食フェア」：平日ランチ大人3,950円・小学生1,900円、ディナー大人5,200円、土日祝ランチはカニ食べ放題付6,450円（税サ込・6歳未満無料／一休掲載のホテルプラン）。12月24・25日はクリスマスビュッフェ：ランチ大人7,500円・6〜12歳3,500円、ディナー大人8,500円・6〜12歳4,000円（税・サ込、カニ食べ放題付き／2026年10月のプレスリリース）",
    hours: "ランチ 11:30〜15:00／ディナー 17:30〜21:30",
    tags: ["アメリカンビレッジ", "サンセット", "リゾート", "和食フェア"],
    description: "美浜アメリカンビレッジに隣接するリゾートのビュッフェレストラン。冬〜春は和食フェアを開催。",
    source: "https://restaurant.ikyu.com/104485/plan12869408",
    checked: "2026-11-30"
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
    checked: "2026-12-07"
  },
  {
    id: "sheraton-sunmarina",
    hotel: "シェラトン沖縄サンマリーナリゾート",
    restaurant: "ダイニングルーム センス",
    area: "west",
    city: "恩納村",
    lat: 26.46102,
    lng: 127.81181,
    meals: ["lunch"],
    prices: {
      lunch: { adult: 3800, child: 1800 },
      dinner: null
    },
    priceNote: "2026年10月3日〜12月27日の土日祝「九州うまかフェア」ホリデーランチ：11〜12月は大人3,800円・小人1,800円・幼児1,000円（税サ込）。12月30日〜2027年1月2日は年末年始ディナービュッフェ 大人8,000円・6〜12歳4,800円・5歳以下無料。2027年1月9日〜4月25日の土日祝ランチは北海道フェア（大人4,500円）、1月3日〜3月14日の金土日ほかディナーは「あぐー豚と島野菜フェア」（大人6,700円・6〜12歳3,300円）（いずれも税サ込）",
    hours: "土日祝ランチ 11:30〜15:00（最終入店14:00）／特別ディナー 17:30〜21:00（最終入店20:00）",
    tags: ["リゾート", "ビーチ", "週末限定"],
    description: "ビーチ目の前のリゾート。週末・祝日のランチビュッフェは12月27日まで九州うまかフェア、年末年始と2027年1月からはディナービュッフェも開催。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5607081.html",
    checked: "2026-12-07"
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
    checked: "2026-12-07"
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
    checked: "2026-12-07"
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
    priceNote: "2026年9月19日〜2027年1月11日の土・日・月・祝日限定ランチ＆スイーツビュッフェ 大人4,600円（2026年8月のプレスリリース。税・サ扱いと子ども料金は未確認）",
    hours: "",
    tags: ["スイーツビュッフェ", "週末限定", "アメリカンビレッジ"],
    description: "2階のレストランで物語をテーマにしたランチ＆スイーツビュッフェを週末・祝日に開催。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5437311.html",
    checked: "2026-11-30"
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
    priceNote: "2026年10月1日〜12月31日「World Celebration Buffet」開催中（通常料金は未確認）。12月23〜25日はクリスマスビュッフェ：ランチ大人4,800円・6〜12歳2,160円、ディナー大人6,800円・6〜12歳3,060円（5歳以下無料。12/13までの一休予約で大人10%オフ。24・25日ディナーは2部制各100分）",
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
    priceNote: "「ストロベリーフェア」（2026年12月11日〜2027年3月11日、1/22に料理入れ替え）：ランチ 大人3,500円・シニア（65歳〜）2,800円・7〜12歳1,750円・3〜6歳800円、ディナー 大人7,500円・7〜12歳3,750円・3〜6歳1,750円（宿泊者は大人7,000円。税・サ込、2歳以下無料）。ディナーは90分フリーフロー3,100円を追加可。12月18〜25日はクリスマス限定ローストチキン（追加料金なし）、12月24・25日はカニ食べ放題付きクリスマスランチ大人5,500円",
    hours: "ランチ 11:30〜14:30（L.O.14:00）／ディナー 18:00〜21:30（L.O.21:00）",
    tags: ["リゾート", "グリル", "いちごフェア"],
    description: "名護のリゾートホテルのビュッフェ＆グリル。冬〜春はいちごを使ったフェアとクリスマス限定のローストチキン。",
    source: "https://www.okinawa.oriental-hotels.com/news/969/",
    checked: "2026-12-14"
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
    lat: null,
    lng: null,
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
    priceNote: "「ウィンターブッフェ〜ルージュ〜」（2026年12月1日〜2027年2月28日）：ランチ 大人3,500円・シニア3,300円・小学生1,300円・4〜6歳550円。ディナー 12/1〜30は大人4,950円・小学生2,200円・4〜6歳1,100円、12/31〜1/2は大人5,500円、1/3〜2/28は大人5,000円・小学生2,500円・4〜6歳1,000円（税・サ込、3歳以下無料）。12月のディナーはボイルズワイガニ食べ放題付き（12/31を除く）、12月18〜25日はクリスマスメニュー",
    hours: "ランチ 11:30〜15:00（L.O.14:30）／ディナー 17:30〜21:30（L.O.21:00）",
    tags: ["オーシャンビュー", "カニ食べ放題", "期間限定フェアあり", "ビーチ"],
    description: "2階のオーシャンビューレストラン。冬は「赤」がテーマのランチ＆ディナービュッフェで、12/24・25はマジックとジャズのステージもある。",
    source: "https://www.southernbeach-okinawa.com/restaurant/menu/26/",
    checked: "2026-12-14"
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
    priceNote: "欧州＆中華ランチビュッフェ。平日 大人3,000円・小人（6〜12歳）1,500円、土日祝 大人3,500円・小人1,750円、幼児（4・5歳）600円。公式ページに営業時間・適用期間の記載なし",
    hours: "",
    tags: ["ライブキッチン", "ピザ・パスタ", "宜野湾", "子連れOK"],
    description: "ホテル1階のレストラン。ライブキッチンやピザ、パスタ、カレーなどの欧風・中華料理が並ぶランチビュッフェ。",
    source: "https://www.laguna-garden.jp/restaurants/menu/1531/",
    checked: "2026-12-10"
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
    priceNote: "和食ランチビュッフェ。平日 大人3,000円・小人（6〜12歳）1,500円、土日祝 大人3,500円・小人1,750円、幼児（4・5歳）600円。適用期間の記載なし",
    hours: "ランチ 11:30〜14:30（公式ページ）／ディナー 17:30〜21:30（最終入店20:30、金・土のみ営業、三線ライブ金・土）",
    tags: ["握り寿司", "天ぷら", "しゃぶしゃぶ", "沖縄料理", "宜野湾"],
    description: "握り寿司、天ぷら、しゃぶしゃぶ、おばんざいなど和食と沖縄料理のランチビュッフェ。金・土曜のディナーでは三線ライブがある。",
    source: "https://www.laguna-garden.jp/restaurants/annon/",
    checked: "2026-12-10"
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
      lunch: null,
      dinner: null
    },
    priceNote: "ビュッフェの料金は未確認。料金・プランは予約サイトで確認が必要",
    hours: "朝食 6:30〜10:00（LO 9:30）／ランチ 11:30〜15:00（LO 14:30）・毎日営業",
    tags: ["那覇", "朝食ビュッフェ", "4階"],
    description: "4階のレストラン「ヴィジョン&エモーション」でビュッフェ形式の朝食とランチを提供。ディナーは同フロアの別店舗（沖縄シュラスコ＆ワイン LaPLata）。",
    source: "https://restaurant.ikyu.com/154624/plan12719352",
    checked: "2026-12-11"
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
    priceNote: "テーマ変更のランチビュッフェ（11月〜）。平日 大人3,500円・小学生1,500円、土日祝 大人3,900円・小学生1,500円、シニア（65歳〜）・未就学児の料金あり。ランチ限定の飲み放題1,800円。12/23〜25はクリスマス、1/1〜3は新春のビュッフェ（別料金）",
    hours: "平日 11:30〜14:30（LO 14:00）／土日祝 11:30〜14:45（LO 14:30・90分制）",
    tags: ["テーマ変更", "北海道素材", "いくら", "飲み放題あり"],
    description: "ホテル1階のオールデイダイニング。北海道素材を中心にテーマを変えながらランチビュッフェを展開している。",
    source: "https://www.loisir-naha.com/restaurant/menu/359/",
    checked: "2026-12-11"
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
    checked: "2026-12-11"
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
    priceNote: "平日（月〜金・祝日は祝日料金）大人2,200円・小学生990円、土日祝 大人2,750円・小学生1,100円。未就学児無料。税・サ込。年末年始は特別料金（金額未記載）",
    hours: "ランチ 11:30〜14:30（LO 14:00）",
    tags: ["やんばるの島野菜", "しゃぶしゃぶ", "土日祝は寿司", "ブルーシール"],
    description: "やんばるの島野菜や魚介、しゃぶしゃぶ、デザートが並ぶランチビュッフェ。",
    source: "https://www.yugaf.com/restaurants/lunch/",
    checked: "2026-12-11"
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
    checked: "2026-12-11"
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
    priceNote: "「Celebration Buffet」（2026年12月1日〜2027年1月15日）大人8,200円・小学生4,100円。12月30日〜2027年1月3日は大人10,600円・小学生5,300円（税・サ込）。フェア後の料金は未確認",
    hours: "ディナー 17:00〜21:00",
    tags: ["リゾート", "ローストビーフ", "期間限定フェアあり", "北部"],
    description: "ノースタワー2階のカフェテラス。年末年始にかけて、目の前で仕上げるローストビーフなどが並ぶ祝祭テーマのディナービュッフェを開催。",
    source: "https://www.terrace.co.jp/busena/restaurants_bars/menu/menu_55797.php",
    checked: "2026-12-14"
  }
];

window.AREAS = { naha: "那覇", south: "南部", central: "中部", west: "西海岸（恩納村など）", north: "北部", islands: "離島" };

window.MEALS = { breakfast: "朝食", lunch: "ランチ", dinner: "ディナー" };
