# 作業記録

- 382 / complex-schanuel / 執筆 c、制作セット 1.4。指定 gpt-6.3-astra / high は coordination/catalog-382/MODEL_PROVENANCE.json の /root/c を参照。
- 初稿開始 2026-12-13 08:59:46 JST、締切 2026-12-13 09:59:46 JST、初稿区切り 2026-12-13 09:07:27 JST、経過 7.7 分。
- 第1段階の初稿引渡し。台帳の表紙日 2026-12-09 と配布パス日 2026-12-11、固定版 PDF の SHA-256 を照合。
- 成果物は article.ja.md と article.en.md、sources.json、citations.json、diagrams 内の原本・自己完結日英 TeX/SVG・citation-build.json。記述と証明の読解箇所、直接入力の適用、留保は sources.json と記事末尾を参照。
- 再生成はリポジトリ直下で node scripts/sync-citations.mjs --registry drafts/catalog-382/complex-schanuel/citations.json の後、python3 drafts/catalog-382/complex-schanuel/diagrams/render.py 。Node, Python 3, XeLaTeX, TikZ, xeCJK, Harano Aji, dvisvgm が必要。public への複製なし。
- 引用同期と --check --text-only、TeX コンパイル、生成記録のハッシュ、renderDraft 上の主張欄・各結論の参照先と表内アンカー、SVG の原典リンク各言語 23 件を確認。five, four, jets, rank, real, residue の日英 12 SVG を sharp で描画し、箱・矢印・注記・リンクの配置に欠落や重なりを認めなかった。
- 著者による自己点検。独立の内容点検は a へ。サイトへの組込み、033・034 と実画面での比較、冊子 PDF、公開前の全体検査と公開は今回未実施。
- 本部への申し送り　03→04 は Corollary 7.2 と Proposition 7.1、補助に Lemmas 4.1–4.2 と Theorem 6.1。Theorem 7.3 の直接利用とは扱わない。実指数体は BG26 の完全性から導出。
- 2026-12-13 09:15 JST　a の点検後、Del74 同一 URL の共用キャッシュ PDF pp. 18, 40 で (6.3.2–3), (8.3.8–9) を再照合し、取得ファイルのハッシュを共用分 d78d4f46742916cd669279e7db365e4db6a43f38d2dcdec6862c6d27d07216b3 に更新。引用箇所・本文・図に変更なし。
