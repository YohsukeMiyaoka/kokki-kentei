// 「国旗ニュース」画面の記事。問題には使わない読み物。
// 国旗が変わったら、ここに記事を足し、国旗の画像は scripts/make-flag-overrides.mjs で差しかえる。

export interface NewsLink {
  label: string;
  url: string;
}

/** 前の国旗は svg-country-flags（2021年までの絵）から出す。今の国旗はアプリの国旗と同じもの */
export interface NewsFlags {
  id: string;
  /** 前の国旗の縦横比（横÷縦）。ないときは前の国旗を出さない */
  beforeAspect?: number;
}

export interface NewsItem {
  date: string; // 'YYYY-MM'
  title: string;
  body: string[];
  flags?: NewsFlags;
  links: NewsLink[];
}

export interface TriviaItem {
  title: string;
  body: string[];
  flag?: string;
  links: NewsLink[];
}

const jaWiki = (title: string): NewsLink => ({
  label: `ウィキペディア「${title}」`,
  url: `https://ja.wikipedia.org/wiki/${encodeURIComponent(title)}`,
});
const enWiki = (title: string): NewsLink => ({
  label: `ウィキペディア（英語）「${title.replace(/_/g, ' ')}」`,
  url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
});

/** 新しい順 */
export const news: NewsItem[] = [
  {
    date: '2026-11',
    title: '北朝鮮の国旗の形が変わった',
    body: [
      '2026年3月に北朝鮮の憲法がかわり、国旗の縦横比が「1:2」から「1:1.65」になりました。前より少し短い形です。このことは11月になって分かり、ニュースになりました。',
      '白い帯が太くなり、白い丸と赤い星が少し真ん中に寄りました。色や意味はかわっていません。国ができた1948年から、形がかわるのははじめてです。',
    ],
    flags: { id: 'KP', beforeAspect: 2 },
    links: [jaWiki('朝鮮民主主義人民共和国の国旗'), enWiki('Flag_of_North_Korea')],
  },
  {
    date: '2026-01',
    title: 'ホンジュラスの国旗が、こい青にもどった',
    body: [
      '2026年1月27日、新しい大統領になったアスフラさんの政府が、国旗の青を水色から、前のこい青にもどしました。',
      '水色になったのは2022年のこと（下の記事）。4年でまたもどったことになります。',
    ],
    flags: { id: 'HN' },
    links: [jaWiki('ホンジュラスの国旗'), enWiki('Flag_of_Honduras')],
  },
  {
    date: '2025-03',
    title: 'シリアの新しい国旗が正式に決まった',
    body: [
      '2024年12月に政府がかわったシリアでは、緑・白・黒の横じまに赤い星3つの旗が使われるようになりました。2025年3月に、これが正式な国旗になりました。',
      '前の国旗は赤・白・黒の横じまに緑の星2つでした。',
    ],
    flags: { id: 'SY', beforeAspect: 1.5 },
    links: [jaWiki('シリアの国旗'), enWiki('Flag_of_Syria')],
  },
  {
    date: '2023-12',
    title: 'キルギスの国旗の太陽が新しくなった',
    body: [
      '赤地に黄色い太陽の国旗はそのままで、太陽の光の形がかわりました。前はうずをまくような光でしたが、まっすぐな光になりました。',
      '「ひまわりみたいに見える」という声があったことが、かえた理由の1つだといわれています。',
    ],
    flags: { id: 'KG', beforeAspect: 5 / 3 },
    links: [jaWiki('キルギスの国旗'), enWiki('Flag_of_Kyrgyzstan')],
  },
  {
    date: '2023-08',
    title: '南スーダンが「正しい国旗」を発表した',
    body: [
      '南スーダンの国旗は、三角形がこい青のものや、星がかたむいたものなど、いろいろな形で作られていました。',
      '2023年8月、政府は「三角形は水色、星はまっすぐ」が正しい国旗だと発表しました。今では、ちがう形の国旗を配ることは南スーダンの法律で禁止されています。',
    ],
    flags: { id: 'SS', beforeAspect: 2 },
    links: [jaWiki('南スーダンの国旗'), enWiki('Flag_of_South_Sudan')],
  },
  {
    date: '2022-01',
    title: 'ホンジュラスの国旗が水色になった',
    body: [
      'ホンジュラスの法律では、昔から国旗の青は「水色（ターコイズ）」と決まっていたのに、ずっとこい青で作られていました。',
      '2022年1月、カストロ大統領の政府が、法律どおりの水色の国旗を使い始めました（2026年にはまたこい青にもどりました）。',
    ],
    links: [jaWiki('ホンジュラスの国旗'), enWiki('Flag_of_Honduras')],
  },
  {
    date: '2021-08',
    title: 'アフガニスタンで、タリバンの白い旗が使われ始めた',
    body: [
      '2021年8月、タリバンという勢力が国をおさめるようになり、白地に黒い文字の旗を使い始めました。',
      'ただ、タリバンの政府を正式にみとめていない国が多く、国連などでは今も前の黒・赤・緑の国旗が使われています。',
    ],
    links: [jaWiki('アフガニスタンの国旗'), enWiki('Flag_of_Afghanistan')],
  },
  {
    date: '2017-10',
    title: 'モーリタニアの国旗に赤い帯がついた',
    body: [
      '緑の地に黄色い月と星の国旗の、上と下に赤い帯がつきました。赤い帯は、国を守るために流された血を表します。',
      '2017年8月の国民投票で決まりました。',
    ],
    links: [jaWiki('モーリタニアの国旗'), enWiki('Flag_of_Mauritania')],
  },
  {
    date: '2016-08',
    title: 'フィジーが国旗をかえるのをやめた',
    body: [
      'フィジーの国旗には、イギリスの国旗（ユニオンジャック）が入っています。政府はこれを新しい国旗にかえようとしていました。',
      'でも2016年8月、リオデジャネイロ・オリンピックのラグビーで金メダルをとったあと、「今の国旗で勝ったのだから」と、かえるのをやめました。',
    ],
    flags: { id: 'FJ' },
    links: [jaWiki('フィジーの国旗'), enWiki('Flag_of_Fiji')],
  },
  {
    date: '2016-03',
    title: 'ニュージーランドは、国民投票で国旗をかえなかった',
    body: [
      'ニュージーランドでは、国旗を「シダの葉」の新しい国旗にかえるかどうか、国民投票をしました。',
      '2016年3月の投票で、今の国旗（ユニオンジャックと赤い星4つ）のままにすることに決まりました。',
    ],
    flags: { id: 'NZ' },
    links: [jaWiki('ニュージーランドの国旗'), enWiki('2015–2016_New_Zealand_flag_referendums')],
  },
  {
    date: '2024-05',
    title: 'おまけ：アメリカの州の旗が次々に新しくなった',
    body: [
      '国旗ではありませんが、アメリカでは州の旗をかえる州が続いています。2021年にミシシッピ州、2024年にユタ州とミネソタ州の旗が新しくなりました。',
      '州のしるし（もんしょう）を青地にのせただけの旗は見分けにくい、というのが理由の1つです。',
    ],
    links: [jaWiki('ミネソタ州の旗'), enWiki('Flag_of_Utah'), enWiki('Flag_of_Mississippi')],
  },
];

export const trivia: TriviaItem[] = [
  {
    title: '日本一大きい日の丸は、島根県の出雲大社にある',
    body: [
      '出雲大社の「かぐらでん」という建物の前にある日の丸は、縦9m・横13.6mで、たたみ約75まい分。重さは約50kgあります。',
      '旗をあげる柱の高さは約47m。ビルの15階くらいの高さです。',
    ],
    flag: 'JP',
    links: [{ label: '日本記録認定協会「日本最大の日章旗」', url: 'https://japaneserecords.org/japanese-records/6940/' }, jaWiki('出雲大社')],
  },
  {
    title: '日の丸の形は、法律で決まっている',
    body: [
      '1999年にできた「国旗及び国歌に関する法律」で、日の丸の形が決められました。',
      '縦と横の比は2:3。赤い丸の直径は縦の長さの5分の3で、丸の中心は旗のちょうど真ん中です。',
    ],
    flag: 'JP',
    links: [jaWiki('国旗及び国歌に関する法律'), jaWiki('日本の国旗')],
  },
  {
    title: '四角くない国旗は、ネパールだけ',
    body: ['ネパールの国旗は、三角形を2つ重ねた形。世界でただ1つの、四角くない国旗です。'],
    flag: 'NP',
    links: [jaWiki('ネパールの国旗')],
  },
  {
    title: '正方形の国旗は、スイスとバチカン',
    body: ['縦と横の長さが同じ正方形の国旗は、スイスとバチカンの2つです。'],
    flag: 'CH',
    links: [jaWiki('スイスの国旗'), jaWiki('バチカンの国旗')],
  },
];
