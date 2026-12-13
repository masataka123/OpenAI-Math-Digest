# 382　カタログ案内

2026-12-13 JST。制作セット1.4。担当 hq、独立点検 b。起動記録と台帳は coordination/catalog-382/ に置いた。原稿の主張、今回の照合、公式が報告する形式化とその対象外を区別した。

## 構成

- 034の冒頭4列表と記事への導線を採用。presentation.json が公式順、結果と役割を保持する。冊子の入口は第2段階で共通ヘッダーに設ける。
- comparison は01の異なる出力を02と07が受け、03で準備した算術的入力と07の対数の独立性が08で合流する流れを示す。01や02から08への個別入力は接続表で追う。
- orbits は03が与える平均消滅次数、共役作用素の軌道の有理性、周期トーサーへの消滅の拡張を区別する。05で周期行列を評価する帰結は、群の一致への入力と分けて表に置いた。
- 1枚に統合すると、03からの異なる出力と08の技術的入力が交差する。図は分岐・合流に絞り、仮定と使用箇所は表へ置いた。表は行き先別にまとめ、重複した分類カードや選択UIは設けない。04の手法の適応と08から07への含意は図の外で説明する。未記録の組は未判定。
- 出典は sources.json、引用は citations.json、接続は connections.json。照合用の Lean 宣言の記録は coordination/catalog-382/LEAN_SCOPE.json。公式が列挙した全24リンク先を確認。原稿の全証明や形式化の実行結果は独立に検証していない。
- 生成はリポジトリ直下で node scripts/sync-citations.mjs --registry drafts/catalog-382/overview/citations.json の後に python3 drafts/catalog-382/overview/diagrams/render.py。XeLaTeX、dvisvgm を使用。引用の長さを調整し、日英両組を画像で目視。比較用画像は coordination/catalog-382/review/comparison.png と orbits.png。実サイトの表示・PDF紙面は第2段階。

2026-12-13 09:19 JST　b の照合で極小性、対数の底、有限被覆、座標環の係数体、Lean 参照行等を修正。02 Proposition A.12 → 03 §13.4 p. 118 の次元項を追加。06 の記事確定に伴いリンクを Proposition 4.2 と Proposition 5.1 の証明段階へ更新。図を再生成し比較図の日英を再点検。

2026-12-13 09:24 JST　独立点検 b が修正版を再照合。本部受領。対象版と留保は coordination/catalog-382/review/overview.md、共通の検査結果は review/receipt.json。
