# 作業記録
- 383 / the-abc-conjecture / A。制作セット1.4。指定 gpt-6.3-astra / high（本部 MODEL_PROVENANCE.json 参照）。
- 初稿開始 2026-12-13 10:18:29 JST、締切 11:18:29 JST。
- 2026-12-13 10:33:35 JST 初稿引渡し。約15分、上限内。本文・図の照合後の点検は別枠。
- 公式固定版の台帳と01、02、382の02、379のEuclidean原典の表紙・ページ・ハッシュを照合。読解箇所、主要主張、両方向の適用、留保は sources.json。日英の原稿、citations.json、diagrams/ の5組の原本・日英TeX/SVGと生成記録を用意した。
- 再生成はリポジトリ直下で node scripts/sync-citations.mjs --registry drafts/catalog-383/the-abc-conjecture/citations.json の後に python3 drafts/catalog-383/the-abc-conjecture/diagrams/render.py 。Node、Python 3、XeLaTeX、TikZ、xeCJK、Harano Aji、dvisvgm が必要。第1段階のため公開コピーなし。
- --check --text-only、citation-build.json の全ハッシュ、renderDraft の5証明節と全主張・全結論アンカー、図中の原典リンク各言語34件を確認。日英5組を sharp で描画し、箱・矢印・引用を目視。明示式の英語図で行折り返しと余白を調整し再確認。034 Schnellの論証単位、033 Orbifold Iitakaの引用案内、改訂063・051・382の主張と図の配置を原稿段階で比較。PC・375pxのサイト実画面比較、冊子、公開コピーを含む全体検査は第2段階へ。
- 02からの計算可能な乗数（Theorem A）と明示式（Theorem A.1）、01からの次元評価・局所選択・剰余体の比較を区別。例外区間の個数は最後の区間の上限を与えない。Lean比較用宣言の打切りと論文の打切りは別式。Lean再実行・全定数や外部証明の独立検証は未実施。
- 別担当 b の点検と受領は本部へ。第1段階のみ、サイト組込み・冊子作成・公開なし。
- 2026-12-13 10:41 JST 別担当 b の点検返却分を反映。Theorem C の標点の台、Lemma 7.1 の固定順と出典 pp. 32–33、(9.1) の係数と無限素点のノルム変更、(12.5) の不一致項の束ね方、関係式の変数、Lean の最大化の記述を補正。共通引用の同期と図の再生成、変更箇所の図の目視、全29ファイルのハッシュ、日英各329数式の多重集合一致を確認。引渡し後の内容点検に伴う修正。
