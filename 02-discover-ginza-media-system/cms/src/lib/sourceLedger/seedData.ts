import type { SourceLedgerEntry } from './types'

// SOURCE LEDGER v1（2026-08-15）初期Core Source候補。
//
// 初期Core Source候補（14件）＋2026-09-04追加のprimary専門店/美術館7件＋2026-09-11追加の
// 収集カバレッジ補完6件（うち木村家・あけぼのの2件は同日中にWebSearchで実在確認しenabled化）
// ＋2026-09-11「スウィーツ候補の安定収集」追加分5件（千疋屋・HIGASHIYA・とらや・銀座ウエスト・
// 帝国ホテル）＋同日続き追加分3件（CAFE PAULISTA・銀座菊廼舎・空也、WebFetchでお知らせ一覧の
// 稼働実績まで確認しenabled:true）＋2026-09-12 BEAUTY母数補完1件（AYURA GINZA）＋同日続き
// デパ地下ブランド4件（ピエール・エルメ・パリ／DALLOYAU／アンリ・シャルパンティエ／GODIVA、
// いずれも全国複数店舗のためfacilityKeyには追加せずginzaRelevanceの明記チェックに委ねる）
// ＋同日続き2 デパ地下・路面店ブランド6件（ブールミッシュ〈銀座単独立地としてfacilityKey
// 追加〉／ジャン＝ポール・エヴァン／フレデリック・カッセル／ルノートル／銀座コージー
// コーナー／銀座若菜〈参考登録・SWEETS候補としては期待薄〉）。
// 【2026-09-12続き2 命名バグ修正】ピエール・エルメ・パリ／DALLOYAU／GODIVA／
// フレデリック・カッセル／ルノートル／銀座若菜の`name`に、説明目的で「（松屋銀座）」
// 「（銀座三越）」等の百貨店名を含めていたところ、`isSingleGinzaVenueSource()`
// （ginzaRelevance.ts）がsourceName文字列に対する部分一致で「銀座の単独施設」を
// 判定する設計のため、これら全国複数店舗ブランドが誤って単独施設と判定される実バグを
// 誘発していた（発見・修正は同日）。`name`から百貨店名を除去し出店先情報は`notes`のみに
// 記載する形へ改めた。今後、複数店舗ブランドの`name`に他の単独施設名を含めないこと。
// ＋2026-09-13追加：銀茶会2025参加和菓子店のうち未登録5件（木挽町よしや／清月堂本店／
// 東京凮月堂銀座／宗家源吉兆庵／銀座松﨑煎餅）＋2026-09-13キル フェ ボン1件
// ＋2026-09-27「毎朝6時の情報収集・候補選定プロンプト」§3照合で判明した未登録
// 10ブランド（ピエール マルコリーニ／ノワ・ドゥ・ブール／ホレンディッシェ・
// カカオシュトゥーべ／サブレミシェル／アンテノール／ミルフィユ メゾン フランセ／
// ベイユヴェール／アンフィニ／Mr. CHEESECAKE／パティスリー GIN NO MORI）。
// 合計62件。urlは初期14件についてはWebSearchで
// 実際の検索結果リンク（AIによる要約文ではなく、検索結果に直接返ってきたURL）を根拠に
// 確認済み（確認日はnotesに記載）。「URLや取得方式が不確かなものを推測で埋めない」という
// 方針のため、複数の候補URLが見つかった情報源（銀座三越・松屋銀座・SEIKO HOUSE GINZA・
// Ginza Sony Park）は、検索結果に直接リンクとして現れ、タイトルとURLの対応が明確だった
// ものを採用し、判断根拠をnotesに残した。将来この判断を人間が見直す余地を残すため、
// 確定情報として無条件に扱わず、次回セッションでの目視確認を推奨する。
//
// このファイルがSOURCE LEDGERの正本（git管理・人間レビュー対象）。DB（source-ledger
// コレクション）へは`seedSourceLedger.ts`で投入し、以後の運用状態（enabled切替・
// lastCheckedAt/lastChangedAt）はDB側で更新していく想定。
export const SOURCE_LEDGER_SEED_DATA: SourceLedgerEntry[] = [
  {
    id: 'ginza-official',
    name: 'GINZA OFFICIAL',
    url: 'https://www.ginza.jp/',
    category: 'ginza_general',
    tier: 'core',
    language: 'ja_en',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀座の公式ウェブサイト（銀座通連合会/GINZA Information Management運営）。街全体の' +
      'イベント・エリア情報を横断的に発信。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'ginza-six',
    name: 'GINZA SIX',
    url: 'https://ginza6.tokyo/',
    category: 'commercial',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes: '商業施設GINZA SIXの公式サイト。ニュース・イベント・店舗情報。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'mitsukoshi-ginza',
    name: '銀座三越',
    url: 'https://www.mistore.jp/store/ginza.html',
    category: 'department_store',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '三越伊勢丹「銀座三越」店舗ページ。旧mitsukoshi.co.jpドメインの店舗ページも見つかったが、' +
      '三越伊勢丹公式の店舗情報ドメイン(mistore.jp)を正とした。2026-08-15 WebSearchで確認。' +
      '【source health・2026-09-11再確認】スイーツ催事の詳細ページ' +
      '（/shopping/event/ginza_e/sweets_collection_51、/shopping/feature/foods_f2/' +
      'event_ginza_f_test.html）を含め WebFetch で3URLとも接続タイムアウト（ETIMEDOUT）。' +
      '2026-08-16記載の「ブラウザ限定の接続レベルの選別」と同一原因が2026-09-11時点でも' +
      '継続していることを確認。mistore.jp ドメイン全体が単純HTTP取得に対し構造的に' +
      '取得不能——URLパスを変えても解消しないため、実ブラウザへのなりすましをしない方針の' +
      '範囲では解決不可（2026-08-16判断を再確認・変更なし）。',
  },
  {
    id: 'matsuya-ginza',
    name: '松屋銀座',
    url: 'https://www.matsuyaginza.com/jp/',
    category: 'department_store',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '松屋銀座公式サイト。企業サイト側の店舗ページ(matsuya.com/ginza/)候補もあったが、検索結果に' +
      '直接リンクとして現れタイトルが一致したmatsuyaginza.comを採用。2026-08-15 WebSearchで確認。' +
      '【source health・2026-09-11再確認】matsuyaginza.com/jp/ 自体は WebFetch で接続でき' +
      '「公式オンラインストア」のヘッダーは取得できたが、具体的な催事・商品情報は確認できず' +
      '（JS描画に依存している可能性）。100周年記念キャンペーンサイト' +
      '（ginza100th-matsuya.com、スイーツ催事情報を掲載）を代替候補として検討したが、' +
      'WebFetch で ENOTFOUND（名前解決不可）——期間限定キャンペーンサイトが既に閉鎖・' +
      '移転した可能性が高く、恒久的な情報源として source registry へ追加するのは見送った。' +
      '百貨店の食品・催事公式ページの安定収集は引き続き未解決の課題として残る。',
  },
  {
    id: 'wako-ginza',
    name: '和光',
    url: 'https://www.wako.co.jp/',
    category: 'brand',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀座4丁目交差点の老舗「和光」公式オンラインブティック。セイコーグループ。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'seiko-house-ginza',
    name: 'SEIKO HOUSE GINZA',
    url: 'https://www.seiko.co.jp/en/seiko_house_ginza/',
    category: 'brand',
    tier: 'core',
    language: 'ja_en',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '和光本館ビルを活用したセイコーのブランド発信拠点。日本語版URL(seiko.co.jp/ginza2020)は' +
      '検索結果でタイトルとURLの対応が不明瞭だったため、対応が明確だった英語版URLを暫定採用。' +
      '日本語ページのURL確定は次回人間が目視確認すること。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'ginza-tsutaya-books',
    name: '銀座 蔦屋書店',
    url: 'https://store.tsite.jp/ginza/',
    category: 'art_culture',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes: 'GINZA SIX 6階の銀座 蔦屋書店公式サイト。展覧会・イベント情報。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'ginza-sony-park',
    name: 'Sony Park',
    url: 'https://www.ginzasonypark.com/',
    category: 'art_culture',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '旧ソニービル跡地の体験型施設Ginza Sony Park公式サイト。Sonyブランド全体のsonypark.comとは' +
      '別に施設固有ドメインが確認できたためこちらを採用。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'shiseido-gallery',
    name: '資生堂ギャラリー',
    url: 'https://gallery.shiseido.com/jp/',
    category: 'art_culture',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '1919年開設、現存する日本最古の画廊とされる資生堂ギャラリーの公式サイト。展覧会情報。' +
      '2026-08-15 WebSearchで確認。',
  },
  {
    id: 'pola-museum-annex',
    name: 'POLA MUSEUM ANNEX',
    url: 'https://www.po-holdings.co.jp/m-annex/',
    category: 'art_culture',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'ポーラ銀座ビル3階、入場無料の展示施設。ポーラ・オルビスホールディングス運営。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'kabukiza',
    name: '歌舞伎座',
    url: 'https://www.kabuki-za.co.jp/',
    category: 'art_culture',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes: '歌舞伎座（松竹運営）公式サイト。公演情報・チケット。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'chuo-city-tourism',
    name: '中央区観光関連',
    url: 'https://www.chuo-kanko.or.jp/',
    category: 'public_tourism',
    tier: 'core',
    language: 'ja',
    sourceType: 'government',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '一般社団法人中央区観光協会の公式サイト。銀座・日本橋・築地・月島・人形町を含む中央区全体の' +
      '観光・グルメ・歴史情報。2026-08-15 WebSearchで確認。',
  },
  {
    id: 'go-tokyo',
    name: 'GO TOKYO',
    url: 'https://www.gotokyo.org/jp/index.html',
    category: 'public_tourism',
    tier: 'core',
    language: 'ja_en',
    sourceType: 'government',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '東京都・公益財団法人東京観光財団運営の東京都観光公式サイト。多言語対応（9言語）。' +
      '2026-08-15 WebSearchで確認。',
  },
  {
    id: 'tokyo-metro',
    name: '東京メトロ',
    url: 'https://www.tokyometro.jp/',
    category: 'transport',
    tier: 'core',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes: '東京地下鉄株式会社（東京メトロ）公式サイト。銀座エリアへのアクセス・運行情報。2026-08-15 WebSearchで確認。',
  },
  // --- 2026-09-04 追加（非 GINZA SIX の公式情報源を広げる。マロン承認）---
  // 「トップページを登録しない／継続巡回できる一覧URLを登録／一覧から個別記事を取得できること
  //  を事前確認する」方針。巡回フェッチャー（fetchSourceContent）で HTTP 200・robots.txt 許可・
  //  抽出リンクのうち classifyUrlGranularity=individual が複数あることを実地確認したもののみ登録。
  //
  // 登録を見送った情報源（403／接続不能／一覧から個別記事を取得できない）：
  //   ・東急プラザ銀座 … 「GinzaNovo」へ改称。旧ドメイン全パスが改称告知へ302、
  //                        ginzanovo.tokyu-plaza.com は接続不可。有効な一覧URLなし。
  //   ・銀座メゾンエルメス フォーラム … maisonhermes.jp／hermes.com とも 403 Forbidden（WAF）。
  //   ・シャネル・ネクサス・ホール … chanelnexushall.jp 接続不能、nexushall.chanel.com 403。
  //   ・ギンザ・グラフィック・ギャラリー（ggg/DNP文化振興財団） … dnpfoundation.or.jp 全パス接続不能。
  //   ・とらや（虎屋） … /news/ は個別記事1件のみ（JS描画のページ送り）。安定した一覧取得不可。
  //   ・銀座菊廼舎／銀座あけぼの／博品館劇場 … /news/・/theater/ が 200 でも links=0（JS描画）。
  //   ・銀座千疋屋 … /news/ 404。トップのみ個別ありだが内容は EC 運用通知中心。
  //   ・銀座木村家 … /news/ から取れる個別リンクは各階レストラン・メニュー紹介（個別催事ではない）。
  //   ・王子ホール … /concert/・/concert/lineup/・/calendar/・/schedule/ が 403 または 404。
  //   ・ヤマハ銀座／森岡書店 銀座店 … 全URL fetch failed（接続不能）。
  {
    id: 'shiseido-parlour-ginza',
    name: '資生堂パーラー',
    url: 'https://parlour.shiseido.co.jp/news/',
    category: 'food',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '資生堂パーラー（銀座本店・レストラン／洋菓子）の公式ニュースリリース一覧。' +
      'トップページではなく継続巡回できる /news/ 一覧を登録。2026-09-04、巡回フェッチャーで' +
      'HTTP 200・robots.txt 許可を確認。ただし当時のリンク抽出は年度ナビ中心だったため、' +
      '個別記事の取得はサイト側の投稿・抽出器の対応次第（アーカイブ誤取得の修正で年度ページは除外済み）。',
  },
  {
    id: 'aida-mitsuo-museum',
    name: '相田みつを美術館',
    url: 'https://www.mitsuo.co.jp/news/',
    category: 'art_culture',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '相田みつを美術館（東京国際フォーラム地下1階・銀座至近）のニュース＆コラム一覧。' +
      '2026-09-04、巡回フェッチャーで HTTP 200・robots.txt 許可・個別記事リンク15件' +
      '（/news/detail_<日付>.html＝展覧会・コラム・ニュースの個別ページ）を実地確認。',
  },
  {
    id: 'kyobunkwan-ginza',
    name: '教文館',
    url: 'https://www.kyobunkwan.co.jp/event-news/',
    category: 'art_culture',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '教文館（銀座・書店／児童書店「ナルニア国」／催事）の公式「催事情報」一覧。' +
      '2026-09-04、巡回フェッチャーで HTTP 200・robots.txt 許可・個別記事リンク10件' +
      '（/<売場>/event-news/event-event/entry-<id>.html＝日付つき催事）を実地確認。',
  },
  {
    id: 'gekkoso-ginza',
    name: '月光荘画材店',
    url: 'https://gekkoso.jp/news',
    category: 'art_culture',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '月光荘画材店（銀座の老舗画材店・GEKKOSO GALLERY／画室・企画）の投稿一覧。' +
      '2026-09-04、巡回フェッチャーで HTTP 200・robots.txt 許可・個別記事リンク4件' +
      '（/<記事ID>＝レッスン・企画・GEKKOSO Presents 等の個別ページ、日付明記あり）を実地確認。',
  },
  {
    id: 'ginza-motoji',
    name: '銀座もとじ',
    url: 'https://www.motoji.co.jp/blogs/events',
    category: 'art_culture',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀座もとじ（銀座の老舗きもの専門店。染織作家展・工芸催事）の「催事」一覧。' +
      '2026-09-04、巡回フェッチャーで HTTP 200・robots.txt 許可・個別記事リンク15件' +
      '（/blogs/events/<slug>＝◯月催事・作家展。日付／《開催終了》明記あり）を実地確認。',
  },
  {
    id: 'yamano-music-ginza',
    name: '山野楽器 銀座本店',
    url: 'https://www.yamano-music.co.jp/information/',
    category: 'art_culture',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '山野楽器 銀座本店（1892年創業の銀座の楽器・音楽専門店。フェア・イベント・音楽教室）の' +
      '「インフォメーション」一覧。2026-09-04、巡回フェッチャーで HTTP 200・robots.txt 許可・' +
      '個別記事リンク15件（/information/<id>＝日付つきフェア・キャンペーン・イベント）を実地確認。',
  },
  {
    id: 'ginza-natsuno',
    name: '銀座夏野',
    url: 'https://www.e-ohashi.com/blog/news/',
    category: 'art_culture',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'daily',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀座夏野（銀座の箸専門店。工芸・暮らし・ワークショップ・季節のギフト）の「お知らせ」一覧。' +
      '2026-09-04、巡回フェッチャーで HTTP 200・robots.txt 許可・個別記事リンク15件' +
      '（/blog/news/<id>＝日付つき記事・ワークショップ案内）を実地確認。',
  },
  // ───────────────────────────────────────────────────────────────
  // 2026-09-11 収集カバレッジ不足の補完（BEAUTY／FOOD／CULTURE が百貨店・蔦屋に偏り、
  // ビューティー専門・老舗・路面店・ギャラリーの母数が薄いため追加）。
  // URL は一般に公開されている公式トップ相当を暫定登録。**enabled:false のまま**にし、
  // 次回巡回前に「一覧ページの実在・robots.txt・個別記事リンク形式」を目視確認してから
  // enabled:true にすること（seedData の他エントリと同じ確認プロセス）。
  // ───────────────────────────────────────────────────────────────
  {
    id: 'shiseido-the-store-ginza',
    name: 'SHISEIDO THE STORE（銀座）',
    url: 'https://thestore.shiseido.co.jp/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'BEAUTY 母数の補完。資生堂の銀座フラッグシップ（コスメ・フレグランス・イベント・限定品）。銀座' +
      '単独立地（他都市に同名店舗なし）。2026-09-11 追加時は要目視確認としたが、2026-09-12の' +
      '「安定して3件以上」対応で WebFetch 再確認——「NEWS & TOPICS」が実際に稼働し、9月の新製品' +
      'キャンペーン（ザ・ギンザ リバイタライザーｎ、Narciso Rodriguezフレグランス等）を掲載して' +
      'いることを確認しenabled:true化。',
  },
  {
    id: 'itoya-ginza',
    name: '銀座・伊東屋',
    url: 'https://www.ito-ya.co.jp/ginza/',
    category: 'commercial',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: false,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SHOPPING／WORKSHOP／GIFT 母数の補完。1904年創業の銀座の文具専門店（フェア・実演・ワークショップ・季節の品）。' +
      '2026-09-11 追加。一覧ページ URL・robots.txt・個別記事リンク形式を目視確認してから enabled 化する。',
  },
  {
    id: 'ginza-kimuraya-sohonten',
    name: '銀座木村家（木村屋總本店）',
    url: 'https://www.ginzakimuraya.jp/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（老舗・あんぱん）母数の補完。1869年創業のあんぱん発祥の店（季節の菓子・限定品・催事）。' +
      '2026-09-11 追加時は enabled:false・要目視確認としたが、2026-09-11の「スウィーツ候補の安定収集」' +
      '実装セッションで WebSearch により公式サイトが稼働中であることを再確認し enabled:true へ変更。',
  },
  {
    id: 'ginza-akebono',
    name: '銀座あけぼの',
    url: 'https://www.ginza-akebono.co.jp/',
    category: 'food',
    tier: 'discovery',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS／GIFT（老舗和菓子）母数の補完。1948年創業（季節の和菓子・ギフト・限定）。' +
      '2026-09-11 追加時は enabled:false・要目視確認としたが、同日の「スウィーツ候補の安定収集」' +
      '実装セッションで WebSearch により公式サイトが稼働中であることを再確認し enabled:true へ変更。',
  },
  {
    id: 'ggg-ginza-graphic-gallery',
    name: 'ギンザ・グラフィック・ギャラリー（ggg）',
    url: 'https://www.ggg.jp/',
    category: 'art_culture',
    tier: 'secondary',
    language: 'ja_en',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: false,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'CULTURE／ART（デザイン専門ギャラリー）母数の補完。DNP 運営、グラフィックデザインの企画展。' +
      '2026-09-11 追加。展覧会一覧ページ URL・robots.txt・会期表記を目視確認してから enabled 化する。',
  },
  {
    id: 'maison-hermes-le-forum-ginza',
    name: '銀座メゾンエルメス フォーラム',
    url: 'https://www.maisonhermes.jp/ginza/le-forum/',
    category: 'art_culture',
    tier: 'discovery',
    language: 'ja_en',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: false,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'ART（現代美術）母数の補完。銀座メゾンエルメス8・9階の展示スペース。' +
      '2026-09-11 追加。展覧会一覧ページ URL・robots.txt・会期表記を目視確認してから enabled 化する。',
  },
  // ───────────────────────────────────────────────────────────────
  // 2026-09-11（スウィーツ候補の安定収集）追加。特定施設・ブランドへの偏りを避けるため、
  // 路面洋菓子店・和菓子店・老舗菓子店・ホテル公式スイーツ情報の4種別から分散して選定。
  // 各 URL は WebSearch で実在・稼働中を確認したうえで enabled:true とした
  // （検索結果に直接返ってきたリンクを根拠に採用。まとめサイト・転載記事は不採用）。
  // ───────────────────────────────────────────────────────────────
  {
    id: 'ginza-sembikiya',
    name: '銀座千疋屋',
    url: 'https://ginza-sembikiya.jp/f/news_release',
    category: 'food',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（銀座の路面洋菓子・フルーツ専門店）母数の補完。1894年創業。「お知らせ・新着情報」' +
      '一覧ページ https://ginza-sembikiya.jp/f/news_release を WebSearch で実在確認（2026-09-11、' +
      '季節スイーツフェア等の新着記事を掲載していることを確認）。',
  },
  {
    id: 'higashiya-ginza',
    name: 'HIGASHIYA GINZA',
    url: 'https://www.higashiya.com/news/?cat=3',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（現代和菓子・茶房）母数の補完。銀座の和菓子・茶房ブランド。「お知らせ」一覧ページ' +
      'https://www.higashiya.com/news/?cat=3 を WebSearch で実在確認（2026-09-11、季節の和菓子・' +
      '限定メニューの新着記事を掲載していることを確認）。',
  },
  {
    id: 'toraya-ginza',
    name: 'とらや（TORAYA GINZA）',
    url: 'https://www.toraya-group.co.jp/toraya/news/?cid%5B%5D=2',
    category: 'food',
    tier: 'primary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（老舗和菓子）母数の補完。1947年〜銀座、2024年に喫茶中心の「TORAYA GINZA」へ' +
      'リニューアル。株式会社虎屋の公式お知らせ一覧 https://www.toraya-group.co.jp/toraya/news/ ' +
      'を WebSearch で実在確認（2026-09-11、新商品・季節の和菓子情報を掲載していることを確認）。',
  },
  {
    id: 'ginza-west',
    name: '銀座ウエスト（GINZA WEST）',
    url: 'https://www.ginza-west.com/',
    category: 'food',
    tier: 'discovery',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（老舗喫茶・洋菓子）母数の補完。1947年創業、着色料・香料不使用の焼き菓子。公式サイト' +
      'https://www.ginza-west.com/ を WebSearch で実在確認（2026-09-11、季節限定商品の告知を確認）。' +
      '一覧ページの正確な URL 構造までは確認できていないため tier=discovery（自動発見に委ねる）。',
  },
  {
    id: 'imperial-hotel-tokyo-gargantua',
    name: '帝国ホテル 東京 ホテルショップ「ガルガンチュワ」',
    url: 'https://www.imperialhotel.co.jp/j/tokyo/news/hotelshop/column_index.html',
    category: 'hotel',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（ホテル公式スイーツ・ペストリー）母数の補完。帝国ホテル東京本館1階のペストリー・' +
      '洋菓子ショップ。公式コラムページ https://www.imperialhotel.co.jp/j/tokyo/news/hotelshop/' +
      'column_index.html を WebSearch で実在確認（2026-09-11、2024年8月のリニューアル情報等を確認）。',
  },
  // ───────────────────────────────────────────────────────────────
  // 2026-09-11 続き（マロン指示により次回優先種別への実接続）。WebSearch で実在確認した
  // うえで WebFetch により「お知らせ／ニュース一覧が実際に稼働しているか」まで確認できた
  // ものだけを enabled:true で追加（一覧ページの存在だけでなく更新実績を確認）。
  // ───────────────────────────────────────────────────────────────
  {
    id: 'cafe-paulista-ginza',
    name: 'CAFE PAULISTA（銀座カフェーパウリスタ）',
    url: 'https://www.paulista.co.jp/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS／喫茶店・カフェの公式季節メニュー母数の補完。1911年創業、日本最古級の喫茶店。' +
      '公式サイト https://www.paulista.co.jp/ を WebFetch で実地確認（2026-09-11、お知らせ' +
      'セクションが実際に稼働・季節メニュー「和栗のキャラメルチーズケーキ」等を掲載していることを確認）。',
  },
  {
    id: 'ginza-kikunoya',
    name: '銀座菊廼舎',
    url: 'https://www.ginza-kikunoya.co.jp/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（老舗和菓子・登録商標「冨貴寄」）母数の補完。江戸和菓子の老舗。公式サイト' +
      'https://www.ginza-kikunoya.co.jp/ を WebFetch で実地確認（2026-09-11、ニュース一覧' +
      'が実際に稼働していることを確認）。',
  },
  {
    id: 'ginza-kuya-sorairo',
    name: '空也（ぎんざ空也／空いろ）',
    url: 'https://www.sorairo-kuya.jp/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（老舗和菓子・空也最中）母数の補完。1884年創業、1949年〜銀座並木通り。公式' +
      '通販サイト「空いろ」https://www.sorairo-kuya.jp/ を WebFetch で実地確認（2026-09-11、' +
      '「9月　催事出店のご案内」「8-10月　季節限定商品のご案内」等の日付つき告知を掲載していることを確認）。',
  },
  // ───────────────────────────────────────────────────────────────
  // 2026-09-12（3件以上の安定生成に向けた BEAUTY 母数の追加補完）。
  // ───────────────────────────────────────────────────────────────
  {
    id: 'ayura-ginza',
    name: 'AYURA GINZA',
    url: 'https://www.ayura.co.jp/',
    category: 'brand',
    tier: 'discovery',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'BEAUTY／WELLNESS 母数の補完。アイングループのスキンケアブランド「アユーラ」が' +
      '2019年に開いた銀座フラッグシップ（1階ショップ＋2階ホリスティックサロン、銀座5-8-13）。' +
      'SHISEIDO系列とは別会社で施設分散に資する。公式サイト https://www.ayura.co.jp/ を' +
      'WebFetchで実地確認（2026-09-12。個別お知らせページ /news/215/ の実在は確認したが、' +
      '一覧ページの正確なURL構造〈/topics/news/ 等の候補あり〉までは確認できていないため' +
      'tier=discovery＝自動発見に委ねる）。',
  },
  // ───────────────────────────────────────────────────────────────
  // 2026-09-12 続き（マロン指摘によるグルメ・スイーツ本格拡張）。百貨店（銀座三越・
  // 松屋銀座）に出店する洋菓子ブランドの**ブランド側公式サイト**。いずれも全国複数
  // 店舗を持つため facilityKey.ts へは追加せず、ginzaRelevance の明記チェック
  // （タイトル・本文に「銀座」「松屋銀座」等の明記があるものだけ）に委ねる——
  // 全社共通ニュースを銀座店確認済みとして扱わない方針を維持。
  // ───────────────────────────────────────────────────────────────
  {
    id: 'pierre-herme-paris',
    name: 'ピエール・エルメ・パリ（PIERRE HERMÉ PARIS）',
    url: 'https://www.pierreherme.co.jp/journal/journal_category/press-release/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（デパ地下パティスリーブランド）母数の補完。松屋銀座B1に店舗。ニュース&' +
      'プレスリリース一覧 https://www.pierreherme.co.jp/journal/journal_category/' +
      'press-release/ をWebFetchで実地確認（2026-09-12、ハロウィンコラボ・新作マカロン' +
      '等の日付つき記事を多数掲載していることを確認）。全国複数店舗のため' +
      'facilityKeyには追加せず、銀座（松屋銀座）明記のある記事のみ採用する。',
  },
  {
    id: 'dalloyau-japon',
    name: 'DALLOYAU（ダロワイヨ）',
    url: 'https://www.dalloyau.co.jp/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（デパ地下洋菓子ブランド）母数の補完。銀座三越B2に店舗。「ACTUALITÉS」' +
      '一覧をWebFetchで実地確認（2026-09-12、価格改定・新作コラボ等の日付つき記事を' +
      '確認）。全国複数店舗のためfacilityKeyには追加せず、銀座（三越）明記のある記事' +
      'のみ採用する。',
  },
  {
    id: 'henri-charpentier',
    name: 'アンリ・シャルパンティエ（銀座メゾン）',
    url: 'https://www.henri-charpentier.com/news/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（洋菓子ブランド、サロン・ド・テ併設の銀座メゾン店あり）母数の補完。' +
      'ニュース一覧をWebFetchで実地確認（2026-09-12、「銀座メゾン サロン・ド・テ貸切' +
      '営業のお知らせ」等、銀座メゾン店に直接言及する記事の実在を確認済み）。全国複数' +
      '店舗のためfacilityKeyには追加せず、銀座メゾン明記のある記事のみ採用する。',
  },
  {
    id: 'godiva-japan',
    name: 'GODIVA（ゴディバ）',
    url: 'https://www.godiva.co.jp/news/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（チョコレートブランド）母数の補完。松屋銀座B1に店舗。ニュース＆トピックス' +
      '一覧をWebFetchで実地確認（2026-09-12、ハロウィン新作コレクション等の日付つき記事' +
      'を確認）。全国複数店舗のためfacilityKeyには追加せず、銀座（松屋銀座）明記のある' +
      '記事のみ採用する。',
  },
  // 2026-09-12 続き2（マロン指摘「デパ地下各ブランド・路面店・専門店へ情報源が広がって
  // いない」を受けた本格拡張）。銀座三越デパ地下洋菓子コーナーのリフレッシュオープン
  // （2024-10、PR TIMES記事で実在確認）に登場するブランドを中心に、公式ドメイン単位で
  // 個別調査・reachability確認（curl 200・robots.txt許可）のうえ追加。同時に調査したが
  // 不採用としたもの（理由つき）：銀座若松（あんみつ発祥、ginza-wakamatsu.co.jp――
  // WordPress feedの最新投稿が「閉店のお知らせ（2023-12-30閉店）」で営業終了と判明、
  // 現存情報源として登録しない）／銀座コロンバン（自社サイトは「原宿スイーツの
  // コロンバン」を名乗り、中央区観光協会側は銀座本店と記載――どちらが最新の実態か
  // 未確認のため今回は見送り）／塩野（赤坂の店で銀座店舗なし）／甘味処 月ヶ瀬（京都の
  // 店で銀座店舗なし）／ザ・ペニンシュラ東京（住所は日比谷でGinza表記の実地確認が
  // 今回はできず見送り）／mistore.jp配下の三越側イベントページ・matsuya.com/ginza/
  // event/（前者はTLS接続後にデータフェーズでタイムアウトし応答なし――既存の
  // 銀座三越コア情報源と同一の既知の取得不可、後者はURLが404で存在確認できず）。
  {
    id: 'boulmich-ginza',
    name: 'ブールミッシュ（銀座本店）',
    url: 'https://www.boulmich.co.jp/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（フランス菓子、路面店）。1973年創業・2004年銀座本店（銀座1-2-3）を' +
      '開業した国内フランス菓子の草分けブランドで、銀座三越デパ地下にも出店。' +
      'WebFetchで自社サイトの「銀座本店」表記を実地確認（2026-09-12）。銀座単独立地' +
      'ブランドとしてfacilityKey／ginzaRelevanceの単独施設判定に追加した。',
  },
  {
    id: 'jean-paul-hevin-japon',
    name: 'ジャン＝ポール・エヴァン（JEAN-PAUL HÉVIN JAPON）',
    url: 'https://www.jph-japon.co.jp/Page/journal/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（ショコラブランド、デパ地下洋菓子コーナーのリフレッシュオープン' +
      '〈2024-10、PR TIMES確認〉で銀座三越出店を確認）。JOURNALページに日付つき' +
      '記事（2026年1月・2025年10月等）を実地確認（2026-09-12）。全国複数店舗の' +
      'ためfacilityKeyには追加せず、銀座（三越）明記のある記事のみ採用する。',
  },
  {
    id: 'frederic-cassel-japan',
    name: 'フレデリック・カッセル（Frédéric Cassel）',
    url: 'https://www.frederic-cassel.jp/blogs/%E3%83%8B%E3%83%A5%E3%83%BC%E3%82%B9',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（フランス菓子、日本初上陸ブランド）。日本国内は銀座三越と京都の' +
      '2店舗のみで、WebSearchで「東京の銀座三越…に店を構え」の記載を確認' +
      '（2026-09-12）。ニュースブログをWebFetchで実地確認。京都店もあるため' +
      'facilityKeyには追加せず、銀座（三越）明記のある記事のみ採用する。',
  },
  {
    id: 'lenotre-japan',
    name: 'ルノートル（LENÔTRE）',
    url: 'https://www.lenotrejp.com/topics',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（フランス菓子）。銀座三越デパ地下のリフレッシュオープン' +
      '（2024-10、PR TIMES確認）でリニューアル出店した4ブランドの一つ' +
      '（他は麻布台ヒルズ等）。/topics に日付つきスラッグ（202607/202609）の' +
      '記事を実地確認（2026-09-12）。複数店舗のためfacilityKeyには追加せず、' +
      '銀座（三越）明記のある記事のみ採用する。',
  },
  {
    id: 'ginza-cozycorner',
    name: '銀座コージーコーナー（銀座一丁目本店）',
    url: 'https://www.cozycorner.co.jp/news/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（洋菓子、路面店）。銀座一丁目本店（銀座1-8-1）の存在をWebSearchで' +
      '確認、「秋のスイーツが登場」等の季節限定商品告知を/news/でWebFetch実地確認' +
      '（2026-09-12）。全国約400店舗のチェーンでニュースは会社共通のためfacilityKey' +
      'には追加せず、銀座（一丁目本店）明記のある記事のみ採用する。reliability=' +
      'medium（会社全体ニュースに占める銀座固有情報の比率が低いと見込まれるため）。',
  },
  {
    id: 'ginza-wakana',
    name: '銀座若菜（株式会社若菜）',
    url: 'https://www.ginzawakana.com/blog/category/news/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'low',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀座三越B2Fに店舗を構える漬物専門店（1953年創業）。マロンの指示で調査対象と' +
      'なったが、業態はSWEETSではなく漬物・惣菜であり、ブログの内容も配送・決済' +
      '案内が中心で「今紹介する理由」のある記事は少ないとWebFetchで確認' +
      '（2026-09-12）。SWEETS候補の主戦力としては期待しない前提で、デパ地下' +
      'ブランドの母数として参考登録のみ行う（reliability=low）。',
  },
  // 2026-09-13（マロン指示「本日の朝刊実運用、銀茶会オリジナル和菓子13店を優先調査」）：
  // 銀茶会（ginchakai.ginza.jp、銀座通連合会主催）は毎年秋に開催され、参加和菓子店が
  // オリジナル和菓子を提供する。2026年（第24回）は準備中で未公開だったため、直近の
  // 実績（2025年＝第23回、WebFetchで実地確認）の参加12店舗のうち、既存SOURCE_LEDGER
  // 未登録の5件をここに追加する（既登録：HIGASHIYA GINZA・とらや・銀座あけぼの・
  // 銀座ウエスト・銀座菊廼舎・空也）。住所はいずれも銀茶会公式サイト掲載の
  // 「銀座N-N-N」表記で確認済み（notesに記載）。
  {
    id: 'kobikicho-yoshiya',
    name: '木挽町よしや',
    url: 'https://kobikichoyoshiya.com/news/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀茶会2025参加店（WebFetchでginchakai.ginza.jp/2025/chaseki/wagashi.htmlの' +
      '参加店一覧を実地確認、住所「銀座3-12-9」掲載）。歌舞伎座裏、創業102年・' +
      '銀座で一番小さいと称される和菓子店。WebSearchで他店舗の存在は確認できず、' +
      '単独立地として扱う（facilityKey・ginzaRelevance双方の単独施設に追加）。',
  },
  {
    id: 'seigetsudo-honten',
    name: '清月堂本店',
    url: 'https://www.seigetsudo-honten.co.jp/archives/category/season_wagashi',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀茶会2025参加店（住所「銀座7-16-15」）。本店は銀座だが、WebSearchで' +
      '松屋銀座B1F・京王百貨店新宿店・横浜高島屋・上野松坂屋にも菓子売店/喫茶を' +
      '確認したため単独施設としては扱わない（facilityKeyには追加しない）。' +
      '銀座本店明記のある記事のみ採用する。「季節の和菓子」カテゴリページを' +
      'URLに採用（news一覧より新規性シグナルとの親和性が高いため）。',
  },
  {
    id: 'tokyo-fugetsudo-ginza',
    name: '東京凮月堂銀座',
    url: 'https://www.tokyo-fugetsudo.jp/news',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀茶会2025参加店（住所「銀座2-6-8」）。自社サイトは「東京凮月堂銀座」を' +
      '名乗るが、会社概要ページ（WebFetch確認）に「有名百貨店、駅ビル、他銘店街」' +
      'での販売の記載があり、全国の百貨店・駅ビル（大宮ルミネ・蒲田東急プラザ等）' +
      'にも出店していることをWebSearchで確認したため単独施設としては扱わない。' +
      '銀座本店明記のある記事のみ採用する。「銀座凮月堂」（ginza-fugetsudo.co.jp）' +
      'は別法人のため混同しないこと。',
  },
  {
    id: 'kitchoan',
    name: '宗家源吉兆庵',
    url: 'https://www.kitchoan.co.jp/news/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀茶会2025参加店（住所「銀座6-9-8」＝銀座本店）。全国に多数店舗を持つ' +
      'ナショナルブランドのためfacilityKeyには追加せず、銀座本店明記のある' +
      '記事のみ採用する。',
  },
  {
    id: 'matsuzaki-senbei-ginza',
    name: '銀座 松﨑煎餅',
    url: 'https://matsuzaki-senbei.com/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      '銀茶会2025参加店（住所「銀座5-6-9」）。創業1804年、「大江戸菓子匠」を' +
      '名乗る煎餅の老舗。WebSearchで他店舗の存在は確認できず単独立地として扱う' +
      '（facilityKey・ginzaRelevance双方の単独施設に追加）。サイト内に明確な' +
      'news一覧ページが見つからずreliability=medium・URLは暫定でトップページ、' +
      'sitemap/RSS探索（Discovery層）での補完に期待する。',
  },
  {
    // 2026-09-17追加・マロン指示：朝処理の統合（SWEETS収集範囲の個別店舗確認）。
    // WebSearch/WebFetchで実在確認済み（グランメゾン銀座、東京都中央区銀座2-5-4
    // ファサード銀座1F・B1F）。お知らせ一覧ページはグランメゾン銀座を含む複数店舗の
    // 新商品告知を掲載するナショナルブランドの公式ページのため、全国トップページの
    // 情報だけで銀座販売と推定しない——個別候補ごとに本文でグランメゾン銀座の明記が
    // あるかをginzaRelevance.ts側の既存判定でそのつど確認する（このシード追加では
    // 判定条件を一切変更しない）。
    id: 'kil-fe-bon-ginza',
    name: 'キル フェ ボン グランメゾン銀座',
    url: 'https://www.quil-fait-bon.com/blogs/news',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'グランメゾン銀座（銀座2-5-4 ファサード銀座 1F・B1F、銀座一丁目駅5出口徒歩0分）' +
      'を実在確認済み。公式お知らせ一覧（複数店舗共通）にグランメゾン銀座の明記のある' +
      '記事のみ採用する——全国ブランドのトップページだけを根拠に銀座販売を推定しない。',
  },
  // 2026-09-27追加（マロン指示：「毎朝6時の情報収集・候補選定プロンプト」§3の
  // スイーツ重点収集先のうち、SOURCE_LEDGER未登録だった10ブランドを追加）。
  // 全件WebSearchで実在・URL・銀座出店を確認し、curlでHTTP 200（到達可能）を
  // 確認済み（2026-09-27）。複数店舗を持つブランドは、公式サイトのトップページ／
  // お知らせ一覧だけを根拠に銀座販売と推定しない——ginzaRelevance.ts側の既存判定
  // （本文中の銀座店明記チェック）にそのつど委ねる（このシード追加では判定条件を
  // 一切変更しない）。
  {
    id: 'pierre-marcolini-ginza',
    name: 'ピエール マルコリーニ 銀座本店',
    url: 'https://pierremarcolini.jp/Page/ginza_information.aspx',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（チョコレート、路面店）。2001年開業のアジア初旗艦店（銀座5-5-8、' +
      '1F店舗・2-3Fカフェ）。ページ自体が銀座本店専用のお知らせページ（' +
      'https://pierremarcolini.jp/Page/ginza_information.aspx）のため店舗明記の' +
      '確認不要。WebSearchで実在・URL確認（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'noix-de-beurre-ginza-mitsukoshi',
    name: 'ノワ・ドゥ・ブール（noix de beurre）',
    url: 'https://noix-de-beurre.com/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（フィナンシェ専門、銀座三越B2F出店）。ブランド公式サイトは全国店舗共通' +
      'のため、本文中に「銀座三越」の明記がある記事のみ採用する——トップページの情報' +
      'だけで銀座販売と推定しない。WebSearchで実在・URL確認（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'hollandische-kakao-stube-ginza-mitsukoshi',
    name: 'ホレンディッシェ・カカオシュトゥーべ（HOLLÄNDISCHE KAKAO-STUBE）',
    url: 'https://hollaendische-kakao-stube.jp/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（バウムクーヘン等ドイツ菓子、銀座三越B2F出店）。ブランド公式サイトは' +
      '全国店舗共通のため、本文中に「銀座三越」の明記がある記事のみ採用する——' +
      'トップページの情報だけで銀座販売と推定しない。WebSearchで実在・URL確認' +
      '（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'sable-michelle-ginza-mitsukoshi',
    name: 'サブレミシェル（Sablé Michelle）',
    url: 'https://www.sable-michelle.com/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（サブレ専門、銀座三越本館B1F出店・2024-12-11開業）。ブランド公式サイト' +
      'は全国店舗共通のため、本文中に「銀座三越」の明記がある記事のみ採用する——' +
      'トップページの情報だけで銀座販売と推定しない。WebSearchで実在・URL確認' +
      '（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'antenor-ginza-boutique',
    name: 'アンテノール（ANTENOR）',
    url: 'https://www.antenor.jp/shops/kanto/ginzamitsukoshi.html',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（洋菓子、銀座三越B2F「銀座ブティック」）。ページ自体が銀座ブティック' +
      '専用の店舗ページ（antenor.jp公式サイト内）のため店舗明記の確認不要。' +
      'WebSearchで実在・URL確認（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'millefeuille-maison-francais-matsuya-ginza',
    name: 'ミルフィユ メゾン フランセ（MILLE-FEUILLE MAISON FRANÇAIS）',
    url: 'https://www.millefeuillemaison.jp/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（ミルフィユ専門、松屋銀座B1F出店。「銀座アヴニュ」等松屋銀座限定商品の' +
      '実績あり）。ブランド公式サイトは複数店舗共通のため、本文中に「松屋銀座」の' +
      '明記がある記事のみ採用する——トップページの情報だけで銀座販売と推定しない。' +
      'WebSearchで実在・URL確認（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'beillevaire-matsuya-ginza',
    name: 'ベイユヴェール（Beillevaire）',
    url: 'https://www.beillevaire.jp/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（フランス発チーズケーキ・乳製品、松屋銀座B1F出店・2019年開業）。' +
      'ブランド公式サイトは複数店舗共通のため、本文中に「松屋銀座」の明記がある' +
      '記事のみ採用する——トップページの情報だけで銀座販売と推定しない。WebSearchで' +
      '実在・URL確認（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'infini-matsuya-ginza',
    name: 'アンフィニ（INFINI）',
    url: 'https://www.infinidepuis2020.com/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（パティシエ金井史章の洋菓子、松屋銀座B1F出店・2020年開業）。' +
      '公式サイトは九品仏本店・松屋銀座店の2店舗共通のため、本文中に「松屋銀座」の' +
      '明記がある記事のみ採用する——トップページの情報だけで銀座販売と推定しない。' +
      'WebSearchで実在・URL確認（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'mr-cheesecake-ginza-six',
    name: 'Mr. CHEESECAKE',
    url: 'https://mr-cheesecake.com/pages/ginza-six',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（チーズケーキ専門、GINZA SIX旗艦店・カフェ併設・デザートコース予約制）。' +
      'ページ自体がGINZA SIX店専用ページ（mr-cheesecake.com公式サイト内）のため店舗' +
      '明記の確認不要。WebSearchで実在・URL確認（2026-09-27、curl HTTP 200）。',
  },
  {
    id: 'patisserie-gin-no-mori-ginza-six',
    name: 'パティスリー GIN NO MORI',
    url: 'https://ginnomori.info/patisserie/news/',
    category: 'brand',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'medium',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'SWEETS（岐阜・恵那銀の森発の洋菓子、GINZA SIX B2F出店・ポップアップから' +
      '常設店へ）。お知らせ一覧は本店・複数出店先共通のため、本文中に「GINZA SIX」' +
      'の明記がある記事のみ採用する——トップページの情報だけで銀座販売と推定しない。' +
      'WebSearchで実在・URL確認（2026-09-27、curl HTTP 200）。',
  },
  // ───────────────────────────────────────────────────────────────
  // 2026-11-17追加（マロン指示：スイーツ以外のグルメ情報の収集対象追加）。
  // マロン提示の33店舗をWebSearch/WebFetchで個別に確認したところ、大多数
  // （料亭・会員制/紹介制・老舗洋食店等）は自社の公式サイト自体が確認できない、
  // または確認できても「お知らせ」等の更新される一覧ページが存在しない
  // （食べログ・ぐるなび等の第三者掲載サイトのみ）ため、自動収集の対象として
  // 追加できなかった（確認できないものは保留・推測で補わない）。
  // 以下3件は、公式サイトと、実際に更新されている「お知らせ・イベント」一覧
  // ページの両方をWebFetchで直接確認できたもの（いずれも2026年11月時点の
  // 季節限定メニュー・フェア情報の掲載を確認済み）。GOURMET（primaryCategory8）
  // は既存のCORE_DAILY_BUCKETS（dailySelectionSupport.ts）に4領域目として
  // 既に存在しており、収集対象の追加以外のロジック変更は不要と判断した。
  // ───────────────────────────────────────────────────────────────
  {
    id: 'ginza-lion-7chome',
    name: 'ビヤホールライオン 銀座七丁目店（銀座ライオン）',
    url: 'https://www.ginzalion.jp/event/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'GOURMET（1934年開業・現存する日本最古のビヤホール。運営は株式会社サッポロ' +
      'ライオン）。公式サイト内フェア・イベント一覧 https://www.ginzalion.jp/event/ ' +
      'をWebFetchで実地確認（2026-11-17、ビールフェア等の季節企画の掲載を確認）。' +
      '会社全体のニュースリリース一覧は https://www.ginzalion.jp/newsrelease/ だが' +
      '銀座七丁目店に限らない全社告知のため、店舗単位の企画が中心のevent一覧を採用。',
  },
  {
    id: 'tokyo-kaikan-prunier',
    name: '東京會舘 レストラン プルニエ',
    url: 'https://www.kaikan.co.jp/news/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'GOURMET（丸の内・東京會舘2F、フレンチ）。エリアは銀座ではなく丸の内（近隣' +
      'エリアとして明記すること）。公式サイトのお知らせ一覧 https://www.kaikan.co.jp/news/ ' +
      'をWebFetchで実地確認（2026-11-17、2026 Christmas・東京會舘オータムフェア2026・' +
      'おせち2027等の季節限定情報の掲載を確認）。一覧は東京會舘内の他レストランの' +
      '告知も含むため、記事本文にプルニエの明記があるものを優先する。',
  },
  {
    id: 'ginza-rangetsu',
    name: '銀座らん月',
    url: 'https://www.ginza-rangetsu.com/news/',
    category: 'food',
    tier: 'secondary',
    language: 'ja',
    sourceType: 'official_site',
    reliability: 'high',
    crawlFrequency: 'weekly',
    enabled: true,
    lastCheckedAt: null,
    lastChangedAt: null,
    notes:
      'GOURMET（1947年創業・すき焼き/しゃぶしゃぶ）。公式サイトのお知らせ一覧' +
      'https://www.ginza-rangetsu.com/news/ をWebFetchで実地確認（2026-11-17、' +
      '「かに祭り2026」〈11月1日〜11月30日〉・11月の前菜・松阪肉最優秀賞受賞牛' +
      '〈11月20日より〉等、現在進行中の季節限定情報の掲載を確認）。',
  },
]

