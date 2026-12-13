# カタログ383　案内・接続の作業記録

- 制作セット1.4。第1段階の本部・案内担当 hq。今回の起動時指定 gpt-6.3-astra / high は coordination/catalog-383/MODEL_PROVENANCE.json を参照。
- 2026-12-13 10:17:56 JST 開始、11:17:56 JST を初稿上限とする。初稿は10:31:10 JST に引渡し（13分14秒）。別担当 c による独立点検と、3記事の最終版へのリンク照合を残す。

## 構成判断

- 034の4列表の粒度に合わせ、公式順の各行で主張・役割を区別した。正式タイトルと原典への別々の入口は共通表で生成する。文献・版と使用内容を図の前に定義し、図の直後に段階説明を置く。文献の見本は033 Orbifold Iitaka、主張から証明への順序は034 Schnell、主張欄の対応は改訂063と051を参照した。案内には独立の命題証明節を設けず、各論文の該当する主張と証明段階に案内する。
- 原典01–03（2026年12月11日版）の供給結果・適用条件・確認箇所・両言語の導線を connections.json に記録。01の補題→02と02の有効な帰結→01を論文単位で往復させると循環に見える。そこで日英各1図に、独立な道具から区間の個数に至る経路と、標的を固定する経路をまとめ、後者をさらに一般の有効定理と数値上界へ分けた。図は主要な帰着で、中間段階は本文と記事へ送った。表はカタログ内の10件の直接入力と1件の帰結への入力を詳述。Theorem D は比較のための別経路として本文で扱う。固定分類や選択UIは省く。
- 03は382のアデール比較を共有するが、調べた範囲では01・02との直接適用は確認できなかった。カタログ外からの5件の直接入力、379の規格化への2件の参照、CHM97による帰結をカタログ内の依存表と分けた。未調査の組の有無は未判定。幾何学的例外集合の真閉性と Theorem A の計算可能な例外、拡大ごとの有限性と種数・数体による一様上界を区別した。
- 382の固定版原典02・03をハッシュ照合し Theorem A.1、Proposition A.12、Lemma 2.5 の記述と383への適用を照合。379は Theorem 5.3 と平面の場合を参照。CHM97 は誌面テキストの Uniformity Conjecture と Conjecture A（p. 2）、Theorem 1.1（p. 3）を照合。出版社PDF本体は未取得で誌面のみの DOI 表示。誌面と PDF の対応・バイナリは未確認。外部入力の証明全体・演算の全検証は含めない。Lean の比較用宣言は coordination/catalog-383/LEAN_SCOPE.json の14範囲にリンクし、公式報告と区別した。Lean と Comparator の再実行はしていない。

## 図・ローカル確認

リポジトリ直下で実行する。使用した Node は v24.24.0。環境に応じて PATH に /Users/iwai/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin を追加。図には Python 3、XeLaTeX、xeCJK、Harano Aji、TikZ、dvisvgm が必要。

```sh
node scripts/sync-citations.mjs --registry drafts/catalog-383/overview/citations.json
python3 drafts/catalog-383/overview/diagrams/render.py
node scripts/sync-citations.mjs --check --text-only --registry drafts/catalog-383/overview/citations.json
```

- 生成した abc.ja.svg と abc.en.svg を原寸相当以上の画像で目視。英語の冒頭ラベルを短くして数式の折返しを解消し、再生成後に日英の箱、矢印、引用の干渉・欠けがないことを確認した。配布用TeXは言語ごとに自己完結。再利用時は diagrams/citation-build.json との一致を確認し、同一版なら再コンパイル不要。
- 担当レジストリの引用同期と --text-only、manifest のハッシュ、renderDraft のローカル出力を確認。案内の overviewSectionIds は papers, diagram-sources, abc, connections, geometric-open, periods, lean, sources の順。冒頭に CATALOGINVENTORYTOKEN が1回。日英の冊子入口は第2段階で共通ヘッダーから付与する。
- 第1段階ではサイト登録・公開コピー・PCと375pxの実画面比較・冊子PDF・公開は未実施。数学的な点検と形式上の受領検査は coordination/catalog-383/review/ を参照。

## 引渡し後の編集

- 10:31–10:33 JST。日英の代名詞と語順をそろえ、区間の添字を十分大きく取る条件、03の入力の既約性を明記した。本文の数式は日英各106件で、順序も一致した。
- 10:35 JST。c の点検を受け、01と02の表が主要な入力の抜粋であることを明記。03の Theorem 3.1 の固定した埋込みと、出力する部分多様体の次数そのものと区別した最適部分多様体の次数和を日英で明示し、382からの高さの近似に使う射の表現を整えた。日英の本文から43件ずつの内部リンクと、20件の接続記録の各記事内リンク先を renderDraft で照合し、引用同期を再確認した。
- 10:39 JST。独立点検者 c の [再点検記録](../../../coordination/catalog-383/review/overview.md) と案内の版 `ea57217142060820922e976754b26c04e533591ac9f18ccbd76eefa0d1d9bf60` の一致を確認した。指摘3点は解消した。外部原典の照合範囲は上記の通り。
- 10:42 JST。02担当の指摘を受け、01の Lemma 6.2 の可逆性が p. 30 に続くことを確認し、案内の誌面・PDF を pp. 29–30 に補正した。引用・出典・接続記録をそろえて日英図を再生成し、目視済みの画像と再描画結果のハッシュが一致した。c が [新版](../../../coordination/catalog-383/review/overview.md) `14c254a17170d915b4d8d6a7ce299fdf2a9624dc7d623990ffbd113373a6a66a` を再点検した。

## 第1段階の品質判定

2026-12-13 10:43 JST。制作本部 hq が記事3本と案内を第2段階への引渡し用に受領した。対象版は [01](../../../coordination/catalog-383/review/01.md)・[02](../../../coordination/catalog-383/review/02.md)・[03](../../../coordination/catalog-383/review/03.md)・[案内](../../../coordination/catalog-383/review/overview.md) の各点検記録および [受領検査](../../../coordination/catalog-383/review/receipt.json) で特定できる。4件の照合用ハッシュを原稿から再計算し、各記録との一致を確認した。

- 01の数え上げと乗数の計算、02の独立な幾何学的入力と高さ評価・有限性、03の次数和と列挙について、各結論への説明先と適用条件、点検での修正・再確認を照合した。案内は01と02の双方向の適用を結果単位で示し、03との共通入力と区別した。今回返却した指摘に未解決のものはない。
- 全3記事は見本に沿って図前の文献と主張、証明対象、図直後の段階説明、末尾の読書案内を備える。記事ごとの証明対象を5・7・5件とした。全主要結果12件、主張と証明対象各17件、結論の対応26件を確認した。日英のインライン数式の順序差は同じ節内の語順による。各第2・第3階層見出しで区切ると数式の種類と出現回数は一致し、表示数式は全30式の順序も一致した。
- 読解箇所と未確認範囲は各点検記録に従う。全証明の正しさ、Leanの再実行、サイトへの組込み、冊子PDFと公開の確認はこの判定に含まない。
