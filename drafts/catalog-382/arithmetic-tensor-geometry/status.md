# 382 / arithmetic-tensor-geometry

制作セット1.4。担当 hq（MODEL_PROVENANCE.json）。初稿開始 2026-12-13 08:51:43.843375 JST、締切 2026-12-13 09:51:43.843375 JST。

初稿区切り 2026-12-13 08:59 JST（約8分）。Theorem 1.1、Corollary 1.2 と Theorem 8.1 の日英主張・3図各2言語・説明、共通引用と照合範囲は sources.json および citations.json。原典 pp. 2–3 と p. 74、§8.2 の二つの打切りを対照。§§9–15 の配線費用と外部入力の証明は未検証。独立内容点検は本部 review/ 参照。

リポジトリ直下で node scripts/sync-citations.mjs --registry drafts/catalog-382/arithmetic-tensor-geometry/citations.json の後、python3 drafts/catalog-382/arithmetic-tensor-geometry/diagrams/render.py。自己点検で引用、XeLaTeX、dvisvgm、日英3組の画像（coordination/catalog-382/review/{main,bound,cor}.png）に重なりなし。共通 renderDraft で日英の proof-overview・proof-1・proof-2・中間主張欄の生成を確認。公開コピー・冊子・サイト画面は第2段階。

09:13–09:18 JST 本部編集。Lemma 7.1 の精度条件、分母の指数と境界での復号を日英で補足。図と引用定義に変更なし。

2026-12-13 09:21 JST　b の照合により Definition 5.1 の同じ点集合・二進有理成分、§8.2 の二乗平均の上界と (15.1)・(15.2) の差の和を明記。§§15.2–15.4 に引用範囲を広げ、日英で再生成。main の引用と数式の配置を画像で再確認。

09:22 JST　(15.1) は p. 70 で §15.2 の直前にあるため、最終版は Figure 4 を含む §15 pp. 69–74 に訂正。

2026-12-13 09:24 JST　独立点検 b が修正版を再照合。本部受領。対象版と留保は coordination/catalog-382/review/01.md、共通の検査結果は review/receipt.json。
