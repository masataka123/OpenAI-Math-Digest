# 382 mumford-tate-abelian / a
- 制作セット1.4。gpt-6.3-astra / high 指定（今回の指定、MODEL_PROVENANCE.json参照）。
- 初稿 2026-12-13 09:00:40 JST 開始、10:00:40 JST 締切。
- 09:11:50 JST 初稿引渡し（約11分）。日英記事、sources.json、citations.json、diagrams/ 内の日英4組の図、自己完結TeXと生成記録。別担当 b の内容点検待ち。
- 読解箇所・対応は sources.json の statements / proofPassages / dependencies、記事末尾を参照。03 Theorem 6.1 の適用と Theorem 7.3 からの帰結を区別し、外部文献は共有キャッシュの固定版を使用。原典の表紙日、配布パス日および対象外とする公式 Lean の Scope を台帳と照合。全証明と全参照先の独立検証はしていない。
- 再生成はリポジトリ直下から node scripts/sync-citations.mjs --registry drafts/catalog-382/mumford-tate-abelian/citations.json と python3 drafts/catalog-382/mumford-tate-abelian/diagrams/render.py。node、Python、XeLaTeX、xeCJK、Harano Aji、dvisvgm が必要。
- --check --text-only 成功。renderDraft 日英の全主張・結論アンカー、図数、マーカー消去、依存表1組7行を確認。sharp で日英全 SVG を画像化し、見出し・式・矢印・引用に欠けと重なりがないことを目視。各言語28リンク。
- 034 Schnell の主張から図・段階への順序、033 Orbifold Iitaka の図前文献案内、改訂063・051の主張欄を構成上の見本にした。実画面比較、サイトとの同期、冊子PDFと公開は対象外。
- 09:13 JST 編集用の依存記録に引用台帳の版・箇所・URLと適用仮定を構造化して収録し、--check --text-only を再確認。
- 09:20 JST 別担当 b の内容点検を受領。依存記録の構造化後の指紋も含め coordination/catalog-382/review/b.md に記録。今回の点検範囲の未処理修正なし。
