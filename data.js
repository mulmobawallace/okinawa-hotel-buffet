/*
 * 沖縄ホテルブッフェ データ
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
    priceNote: "土日祝ランチ・90分制／大人4,400円〜、小人2,700円〜、幼児1,000円〜（税込）。2026年12月30日〜2027年1月3日は年末年始ブッフェ（ランチ大人5,000円、ディナー大人10,000円・フリードリンク付、1/1・2は朝食ブッフェ大人4,500円）",
    hours: "土日祝ランチ",
    tags: ["駅近", "ローストビーフ", "期間限定フェアあり", "県産食材"],
    description: "7階のオールデイダイニング。週末ランチのほか、年末年始（12/30〜1/3）は初開催のディナーブッフェも予定。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5594816.html",
    checked: "2026-11-30"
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
    description: "ライブキッチンが人気の本格ブッフェ。12月25日まではクリスマス仕様のメニューで営業。",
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
      lunch: { adult: 3800, child: null },
      dinner: { adult: 5000, child: null }
    },
    priceNote: "平日ランチ大人3,800円（税サ込・90分制・6歳未満無料／一休 2026年11月時点）。ディナー5,000円〜は予約サイトの目安で、公式ページではディナーはコース・アラカルト表記（ディナーブッフェの有無は要確認）。12月24・25日は7F THE OCEAN ROOMで30組限定クリスマスファミリーブッフェ（大人8,500円・フリードリンク付）",
    hours: "ランチ 11:30〜15:30（L.O.14:00）／ディナー 17:00〜22:00（L.O.21:00）（公式サイト）",
    tags: ["オールデイブッフェ", "世界の料理", "駐車場あり"],
    description: "世界各国の料理が並ぶオールデイブッフェ。ブッフェに加えてオーダー式の料理も選べる。",
    source: "https://southgatehotel.jp/restaurant/the-sail-kitchen",
    checked: "2026-11-30"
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
    priceNote: "2026年11月28日〜2027年2月8日「冬の美食 -Winter Harmony-」：ランチ平日大人3,900円・土休日4,500円、ディナー平日5,500円・土休日6,000円（税・サ込）。12月24・25日はクリスマスブッフェ（ディナー大人7,000円・90分制）、12/31〜1/3は特別料金",
    hours: "ランチ 11:30〜15:00／ディナー 17:30〜21:30",
    tags: ["オーシャンビュー", "季節フェア", "県産食材"],
    description: "季節ごとにテーマを変えるブッフェフェアを開催。冬は「Winter Harmony」、クリスマス2日間は特別ブッフェ。",
    source: "https://www.princehotels.co.jp/ginowan/plan/jinon/2026season-buffet_winter",
    checked: "2026-11-30"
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
    priceNote: "2026年11月10日〜2027年3月8日「和食フェア」：平日ランチ大人3,950円・小学生1,900円、ディナー大人5,200円、土日祝ランチはカニ食べ放題付6,450円（税サ込・6歳未満無料／一休掲載のホテルプラン）",
    hours: "ランチ 11:30〜15:00／ディナー 17:30〜21:30",
    tags: ["アメリカンビレッジ", "サンセット", "リゾート", "和食フェア"],
    description: "美浜アメリカンビレッジに隣接するリゾートのブッフェレストラン。冬〜春は和食フェアを開催。",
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
    priceNote: "琉球料理ディナーブッフェ 大人6,000円・小学生3,500円（ソフトドリンク・ショーチャージ込、サービス料15%別）",
    hours: "",
    tags: ["琉球料理", "ショーあり", "リゾート"],
    description: "琉球料理を中心にしたディナーブッフェ。伝統芸能ショーとセットで楽しめる。",
    source: "https://www.tablecheck.com/ja/anaintercontinental-manza-orchid",
    checked: "2026-11-30"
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
    priceNote: "2026年10月3日〜12月27日の土日祝「九州うまかフェア」ホリデーランチ：11〜12月は大人3,800円・小人1,800円・幼児1,000円（税サ込）。12月30日〜1月2日は年末年始ディナーブッフェ（料金未確認）",
    hours: "土日祝ランチ 11:30〜15:00（最終入店14:00）",
    tags: ["リゾート", "ビーチ", "週末限定"],
    description: "ビーチ目の前のリゾート。週末・祝日のランチブッフェは12月27日まで九州うまかフェア。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5493723.html",
    checked: "2026-11-30"
  },
  {
    id: "renaissance-okinawa",
    hotel: "ルネッサンス リゾート オキナワ",
    restaurant: "",
    area: "west",
    city: "恩納村",
    lat: 26.43534,
    lng: 127.78845,
    meals: ["dinner"],
    prices: { lunch: null, dinner: null },
    priceNote: "料金は要確認（過去の期間限定開催時は大人6,000円）",
    hours: "",
    tags: ["琉球芸能", "子連れOK", "リゾート"],
    description: "「琉球の宴×The Buffet」として伝統芸能とブッフェを一緒に楽しめるディナーを展開。",
    source: "https://kids.rurubu.jp/article/81713/",
    checked: "2026-11-11"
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
    tags: ["スイーツブッフェ", "週末限定", "アメリカンビレッジ"],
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
    prices: { lunch: null, dinner: null },
    priceNote: "2026年10月1日〜12月31日「World Celebration Buffet」開催中。料金は公式で確認してください",
    hours: "",
    tags: ["首里城", "世界の料理", "期間限定フェアあり"],
    description: "首里城近くのホテルのブッフェレストラン。12月末まで世界の料理をテーマにしたランチ＆ディナーブッフェ。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5522596.html",
    checked: "2026-11-30"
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
    prices: { lunch: null, dinner: null },
    priceNote: "2026年12月11日〜2027年3月11日はストロベリーフェア（料金は税・サ込の設定、金額は公式で確認してください）",
    hours: "ランチ 11:30〜14:30（L.O.14:00）／ディナー 18:00〜21:30（L.O.21:00）",
    tags: ["リゾート", "グリル", "いちごフェア"],
    description: "名護のリゾートホテルのブッフェ＆グリル。冬〜春はいちごを使ったフェアとクリスマス限定のローストチキン。",
    source: "https://ryukyushimpo.jp/prtimes/entry-5598630.html",
    checked: "2026-11-30"
  },
  {
    id: "rihga-royal-dining19",
    hotel: "リーガロイヤルグラン沖縄",
    restaurant: "Dining 19（ナインティーン）",
    area: "naha",
    city: "那覇市泉崎（沖縄県庁前周辺）",
    lat: null,
    lng: null,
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
    lat: null,
    lng: null,
    meals: ["breakfast", "dinner"],
    prices: {
      lunch: null,
      dinner: { adult: 4950, child: 2970 }
    },
    priceNote: "ディナーブッフェ 大人4,950円・4〜12歳2,970円（税込・4歳未満無料）。朝食ブッフェ 大人1,650円・4〜12歳1,100円。夏の期間限定プロモーション（2026年7〜10月）の料金と同額",
    hours: "朝食 6:30〜10:00（LO 9:30）／ディナー 18:00〜21:30（LO 21:00）・不定休",
    tags: ["ディナーブッフェ", "生演奏・三線ライブ", "西海岸", "子連れOK"],
    description: "1階のダイニング。ディナーはブッフェ形式で、18:30と19:45に三線の生演奏がある。",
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
  }
];

window.AREAS = { naha: "那覇", south: "南部", central: "中部", west: "西海岸（恩納村など）", north: "北部", islands: "離島" };

window.MEALS = { breakfast: "朝食", lunch: "ランチ", dinner: "ディナー" };
