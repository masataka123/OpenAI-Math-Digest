# 384　カタログ案内

2026-12-13 JST。制作セット1.4、第1段階。全体開始10:22、上限11:22。日英案内・主要結果・全体図 hq、別担当点検 a、他カタログとの接続 e、接続の別担当点検 hq。384限定の指定 gpt-6.3-astra / high と起動の記録は coordination/catalog-384/MODEL_PROVENANCE.json、読解と修正の記録は同ディレクトリの review/a.md と review/hq.md を参照。

## 版と構成

- 公式一覧の Number theory、原稿の順序、配布版は coordination/catalog-384/inventory.json と照合した。番号384、論文ID dedekind-erh の1本。版の識別に配布パスの2026-12-11を使う。全145頁で表紙日付はない。
- 034の4列表を1行で使用する。presentation.json は Theorem 1.1 と Corollary 1.2、開臨界帯の条件、Artin の極の留保、相反する評価を記載。共通表のトークンは節内で単独に置く。051同様に表の直後に短い証明案内を置き、日英とも overviewSectionIds は ['papers', 'guide', 'sources'] とする。冊子への入口は第2段階の共通ヘッダーで扱う。
- 公式順の記事表の後から、記事の proof-overview、proof-overview-step-4、sources へ案内する。上界と下界の分岐・合流は個別記事の主定理図に置いた。単論文でカタログ内の別の分岐や合流はない。他カタログからの直接入力と方法の比較は作用する段階が異なるため、カタログに別の総括図・分類・選択UIは設けない。
- sources.json と citations.json が案内の出典。原典 p.1 の主張、§§1–2 pp.1–18 の動機と有理数体での模型、§5.4 pp.36–37 と §20.8 p.142 の矛盾を照合。connections.json は003・379・382の選択した関係。未記録の関係は未調査。全証明の独立検証、外部証明の再検証、Lean の実行はしていない。

## 検査と引渡し

- 10:37 に a が主張、図、記事冒頭の6段階と案内の修正を再照合した。開臨界帯、二つ目の剰余の選択、曲線と行列式の条件を明示。引用確認には node scripts/sync-citations.mjs --check --text-only --registry drafts/catalog-384/overview/citations.json を使用。
- 10:38 に renderDraft と renderCatalogInventory で日英の副題、節ID、表の置換、原典と記事のリンクを確認。記事の主定理図の仮組みも日英で目視した。統合版の共通検査は coordination/catalog-384/review/receipt.json を参照。サイト組込み、冊子日英PDF、正式な画面比較、公開と反映確認は未実施。
