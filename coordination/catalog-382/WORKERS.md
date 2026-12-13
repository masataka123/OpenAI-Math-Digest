# 382 第1段階の担当指示（制作セット1.4）

今回のユーザー指定で本部・全員 gpt-6.3-astra / high 明示。従来の機種指定だけ置換。最初に PROJECT_PLAN.md, AGENTS.md, production/README.md と制作セット（特に FORMAT_CONTRACT, ARTICLE_TEMPLATE, CATALOG_TEMPLATE, CITATIONS, RECORDS, WORKER_TEMPLATE, RELEASE_CHECKLIST）、日英 iwai-tex-ja/en スキルおよび参照ガイドを確認。指定見本は034 Schnell、033 Orbifold Iitaka、改訂063・051。論文ごと実作業開始・締切・区切りをJSTで記録。初稿は読解・自己点検込み各最大60分、最低時間なし、自動延長なし。見通しよくまとめたら次へ進む。共通制作指示書、サイト、public、既存記事は変更不可。コミット・冊子PDF・組込みは行わない。

inventory.json の担当の draftDirectory のみ執筆・生成。source/01.pdf 〜 08.pdf・同名.txt（pdftotext -layout）・lean.mdを共用、重複取得禁止。原稿表紙日と配布パス日、OpenAI26a〜hの引用キー、固定URLは台帳。外部原典は必要なものを照合し、共用キャッシュ coordination/catalog-382/source/external/ へ文献IDで置き、既存版・他担当と調整。解説は研究者向けに主定理・主要系の全結論と重要な中間命題の仮定、量化、式、結果番号、頁を原典順に。証明本文で非自明な帰着、仮定の用途、直接使う外部結果の記述・実際の適用を確認。照合を保留した点は日英本文にも明記。原稿の主張・公式Lean対象と対象外・編集の照合範囲を区別し正しさは保証しない。

article.ja/en.md、sources.json、citations.json、diagrams/、status.md、必要ならcatalog-changes.md。主定理全体と中間命題の証明節で主張→引用付きTeX/TikZ図→直後の数式・段階説明。共通引用の主張欄と全結論の対応、図前の文献一覧、証明対象、原典読書案内必須。矢印ごと役割、原典番号・頁・リンク。日英自己完結TeX・SVG・citation-build.json生成と目視。node scripts/sync-citations.mjs --registry ... と --check --text-only 使用。drafts/catalog-357/regular-rcd-coordinates/diagrams/render.py は共通処理の参考（番号とID変更）。第1段階なので公開コピーなし。全記事完了まで待たず各篇完成時、担当・主な接続の供給元と使用位置・留保を本部へ連絡して次へ。

- hq が01と案内・接続・Lean整理。各記事から接続先の結果と使用ページを受け取る。
- a が02→05執筆、03・04・06の別担当点検。テンソル比較からフィルトレーションへ移る仮定、05の各入力を区別。
- b が08→07執筆、02・05の別担当点検。強弱の包含と直接利用の向き、各局所条件を調べる。
- c が03→04→06執筆、01・08・07の別担当点検。モノドロミーの定理の各形、応用で実際に使う形を特定。
- 点検は改めて依頼する。本人以外が原稿・証明・引用・図・日英を原典に照合し coordination/catalog-382/review/ に記録。修正は著者に返し影響範囲を再確認。

2026-12-13 09:18 JST 変更。01 の点検を着手前に c から b へ移した。b は案内の照合も担当。実際の分担は MODEL_PROVENANCE.json と inventory.json に反映。
