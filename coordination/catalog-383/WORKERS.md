# 383　第1段階の担当指示

[制作セット1.4](../../production/README.md)・[台帳](inventory.json)・[担当記録](MODEL_PROVENANCE.json)を使用する。本部を含む全制作担当の指定は今回の依頼を優先し `gpt-6.3-astra` / `high`。第1段階で停止する。サイトへの組込み、冊子生成、共通ファイルの変更、commit、push は行わない。

## 対象

`/Users/iwai/Desktop/GitHub/OpenAI-Math-Digest/drafts/catalog-383/` 以下の自分の担当フォルダで執筆・図生成する。原典は `coordination/catalog-383/source/01.pdf` から `03.pdf`、同名の抽出テキスト、公式一覧とLean資料を共用する。他担当の原稿を直接変更せず、修正は執筆者に返す。

| 担当 | 執筆・記録範囲 | 別担当点検先 |
|---|---|---|
| a | 01 `the-abc-conjecture`、OpenAI26a | 02 → `review/02.md` |
| b | 02 `vojta-strong-bombieri-lang`、OpenAI26b | 01 → `review/01.md` |
| c | 03 `effective-zilber-pink`、OpenAI26c | 案内・接続 → `review/overview.md` |
| hq | 本部、`overview` の案内・接続・構成判断、内容と品質の受領 | 自分の案内は c の照合を受ける |
| lean | 公式説明・比較命題・形式化範囲の調査 | 03 → `review/03.md` |
| records | 書誌台帳、担当と工程の記録、機械検査・引継ぎ | 数学の内容点検は担当しない |

## 執筆と点検

1. 開始・締切・初稿終了をタイムゾーン付きで `status.md` に記す。読解・執筆・図・自己点検を含め1篇最大60分、下限なし。未確認は明記し自動延長しない。後続の修正は別記する。
2. 原典順の主張に仮定・量化・結論・原典番号・ページを含める。主要結果の各結論と独立して説明する中間命題に、図前の主張、引用付きTeX図、直後の説明を対応させる。直接入力の記述と適用箇所を読み、別証明・背景・未確認の接続と区別する。原稿の主張、公式Leanの範囲、編集側の照合を分ける。
3. 各記事に日英 `article.*.md`、`sources.json`、`citations.json`、`diagrams/`、`status.md` を置く。[引用規約](../../production/CITATIONS.md)に従い `author-key`、図前の文献一覧、証明対象、主張と結論の説明先、末尾の読書案内を揃える。担当のレジストリだけを同期し、日英TeX/SVG、`citation-build.json` を生成・点検する。公開コピーを作らない。
4. [形式仕様](../../production/FORMAT_CONTRACT.md)に従い、案内には公式順の `presentation.json` と `connections.json` を置く。供給結果、実際の使用箇所、必要な仮定、接続の種類と確認範囲を明示する。分類・総括図は主要な接続全体を見て採否の理由を記録する。
5. 執筆者以外の担当が固定版の原典、証明本文、直接入力と使用箇所、日英の記述・図・結論への対応を照合する。対象版、照合箇所、修正と再点検、未確認を指定先に残す。機械検査と数学の点検を別に記録する。
