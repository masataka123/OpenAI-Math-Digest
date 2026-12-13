# 383　Diophantine problems ／ ディオファントス問題

**公開確認済み。** [日本語版](https://masataka123.github.io/OpenAI-Math-Digest/ja/catalog/383/) ・ [英語版](https://masataka123.github.io/OpenAI-Math-Digest/en/catalog/383/) ・ [公開記録](STAGE3_COMPLETION.json)。 2026-12-13 10:43 JST、[制作本部の品質判定](../../drafts/catalog-383/overview/status.md)で3篇と案内を受領した。[日本語冊子](../../public/pdf/catalog-383-ja.pdf)と[英語冊子](../../public/pdf/catalog-383-en.pdf)は[紙面点検済み](review/pdf-stage2.md)。第3段階の指示を受けて[実画面検査](review/browser-stage3.md)を完了した。[準備記録](PREPARATION_REVIEW.md)と[引継ぎ](HANDOFF.md)を参照。

制作セット1.4。2026-12-13 JST、`/Users/iwai/Desktop/GitHub/OpenAI-Math-Digest` の既存ブランチ `main`、起点 `8218e06fe5c1539b01022c7b38e28cc8fecda0cc`。開始時から別件の未追跡ファイルが多数ある。第1段階の成果物は `drafts/catalog-383/` と `coordination/catalog-383/`。第2段階でサイト登録、配布用の図、日英冊子と版情報を加えた。別件の変更は対象外。

## 原典とサイトの登録状況

- [書誌台帳](inventory.json) の固定版は openai/math の `0a7d702ba75db81ba09de7600adeefcd637588c1`。[公式一覧](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/CONTENTS.md#family-383) と [overview.tex 第142行](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/overview.tex#L142)、[overview.pdf](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/overview.pdf) p. 5 を照合した。全3篇、351頁。表紙日と配布ディレクトリの日付はいずれも2026-12-11。手元の既存台帳とサイト登録を照合し、同一記事なし。全篇新規の multi 構成。
- 数論（Number theory）の見出しは overview.tex 第76行、PDF p. 2。001–031、382–384 の順序と版は [catalog-subjects.json](../../src/data/catalog-subjects.json) の当該分野に反映済み。第2段階で [site.mjs](../../src/data/site.mjs) の数論掲載一覧に383を追加し、3篇を登録した。同じ作業場で登録された384は別件。
- `source/` はローカルの読解用。取得時に窓口が論文PDFと比較用Lean 8ファイルのGit blobを照合した。同一固定版の382から共用した CONTENTS.md、overview.tex、overview.pdf はバイト単位で一致。既存の数学原稿・図・点検結果を383の制作根拠に含めない。参照用の原典を再配布しない。
- リポジトリ直下から `python3 coordination/catalog-383/inventory.py` で公式順・書誌・表紙・ページ数・ハッシュを再照合できる。取得先とPDFのSHA-256は台帳を参照。台帳の編集状態を再生成で巻き戻さない。

## 担当と成果物

[担当指示](WORKERS.md) ・ [起動記録](MODEL_PROVENANCE.json) ・ [検査と残作業](RELEASE_CHECKLIST.md) ・ [サイト本部への引継ぎ](SITE_HQ_HANDOFF.md)。今回指定のモデルと推論設定を本部を含む全制作担当に適用した。表の01–03は383の中での掲載順。

| 順 | 公式論文名 | 日英原稿 | 読解と時間 | 執筆 | 別担当点検 |
|---|---|---|---|---|---|
| 01 | The abc conjecture | [日](../../drafts/catalog-383/the-abc-conjecture/article.ja.md)・[英](../../drafts/catalog-383/the-abc-conjecture/article.en.md) | [出典](../../drafts/catalog-383/the-abc-conjecture/sources.json)・[作業](../../drafts/catalog-383/the-abc-conjecture/status.md) | a | [b](review/01.md) |
| 02 | Vojta’s conjecture and strong Bombieri–Lang | [日](../../drafts/catalog-383/vojta-strong-bombieri-lang/article.ja.md)・[英](../../drafts/catalog-383/vojta-strong-bombieri-lang/article.en.md) | [出典](../../drafts/catalog-383/vojta-strong-bombieri-lang/sources.json)・[作業](../../drafts/catalog-383/vojta-strong-bombieri-lang/status.md) | b | [a](review/02.md) |
| 03 | Effective Zilber–Pink for mixed Shimura varieties | [日](../../drafts/catalog-383/effective-zilber-pink/article.ja.md)・[英](../../drafts/catalog-383/effective-zilber-pink/article.en.md) | [出典](../../drafts/catalog-383/effective-zilber-pink/sources.json)・[作業](../../drafts/catalog-383/effective-zilber-pink/status.md) | c | [lean](review/03.md) |

- hq が本部と [日本語案内](../../drafts/catalog-383/overview/article.ja.md)・[英語案内](../../drafts/catalog-383/overview/article.en.md)・[公式順表](../../drafts/catalog-383/overview/presentation.json)・[接続](../../drafts/catalog-383/overview/connections.json) を担当する。[構成判断](../../drafts/catalog-383/overview/status.md) と [cの点検](review/overview.md) を参照。
- lean が [公式の説明](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) と [比較対象の宣言](LEAN_SCOPE.json) を調べる。records が台帳と制作記録、[受領検査](review/receipt.json) を担当する。
- 第2段階はサイト本部 site383 が組込み・日英冊子・公開前検査と判定、review383 が画面比較、pdf383 が紙面検査と WeasyPrint による補足表示、stage2records が版照合・記録を担当。
- 第3段階は本部 release383 が383の差分の切り分け・再検査・公開判定・公開・Actions確認、visual383 が実画面と操作、live383 が公開先と配布物の照合、docs383 が版照合と記録、book383 が最終版の日英冊子の再照合を担当。
