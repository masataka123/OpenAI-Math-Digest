# 384　第2段階の画面・図の点検

2026年12月13日 JST、担当 screen（384限定の指定 `gpt-6.3-astra` / `high`）。対象は [384の台帳](../inventory.json) にある `dedekind-erh` の日本語・英語版。画面表示の点検に限る。原典の再検証・冊子の点検・公開確認は含めない。

## 公開用SVG

[公開用コピー](../../../public/diagrams/catalog-384/dedekind-erh/) の日英各19枚を記事順に並べ、1枚につき幅875pxで目視した。作業用の対照画像は `tmp/384-screen/p1.png` から `p19.png`。原本の再コンパイルは行っていない。

- 主図 `main` の3aと3bは左右に分かれ、矢印の横で説明・出典を読み分けられる。最下段の数式は合流先の枠内に収まる。
- `prime-excess` から `assembly` までの17図で、各箱の見出し・数式、箱間の説明と下線付きの引用が独立している。5段の `prime-excess`、`exact-copies` でも欄外への欠けや矢印との衝突は見当たらない。
- `adelic` の [OpenAI26b]、`exact-copies` の [LO]、`hecke-artin` の [Neu] は、本稿内の番号と区別できる。最後の [Neu] は誌面503とPDF 511、誌面522とPDF 530の対を日英で判読できる。

## ビルド済みHTMLの構造

日英とも034と同じ見出し・順序の4列表が384では1行。Schnell、Orbifold Iitaka と同じ `theorem-statement`、`figure-key`、`proof-figure`、`proof-explanation`、`source-line` を確認した。384は主要結果2件と中間結果17件、図前の文献案内12項、図19枚と各図の直後の説明、末尾の原典案内10項を確認した。

## 実画面

共通処理の初回と2回目はPDF環境検査でChromeの起動が失敗したため、両実行とも画面画像がない。SVG単体とHTMLの確認はブラウザー表示の確認には含めない。日英1280px・375pxの画面、指定見本との画像比較、拡大・引用・アンカー保持等の操作は共通処理の再実行後に確認する。

11:00 JST 時点の参照記録は [初回](../../../tmp/catalog-preparation/384/2026-12-13T01-54-16.104Z-85046/HANDOFF.md) と [2回目](../../../tmp/catalog-preparation/384/2026-12-13T01-55-50.288Z-98942/HANDOFF.md)。再開時はサイト本部による `npm run catalog:prepare -- --catalog 384` の新しい実行記録と `browser/index.html` を開く。両言語の034一覧、Schnell、033 Orbifold Iitakaとの比較では、384の長い題名、表の右端、図前の文献一覧、長い式の入る主張欄、図の前後の見出しと出典行、末尾の読書案内を確認する。
