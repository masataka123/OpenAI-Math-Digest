# 383　日英冊子の引用領域を測定した手順

2026-12-13 JST。生成・計測は site383、記録の保存と再照合は stage2records。初回の Chrome 起動失敗後、サイト本部は共通の組版処理を使い、図中のリンク領域を dvisvgm の SVG から求めた。対象は今回の383に限る。共通スクリプトは変更していない。サイトの実ブラウザ検査は別途必要。

## 保存した証拠

- [計測コード](measure.py) は引用の白い背景矩形と下線、文字の参照先と原点、変換と viewBox を点検し、相対座標と URL を取り出す。対象外の図形式を検出した場合は停止する。[382の両言語のChrome計測と比較した記録](reference.log) は手法の比較用で、383のブラウザによる測定結果ではない。
- [一時ドライバーの作成コード](derive.py) と [共通スクリプトからの差分](render.diff) は、依存先の相対パス、計測部分、ハッシュの扱いと出力先を示す。原版は Git `8218e06fe5c1539b01022c7b38e28cc8fecda0cc` の `scripts/build-catalog-pdf.mjs`（SHA-256 `606c3810ce826b7202efd01f5e99e889fab2fec4f782279aa93903245eae47e7`）。差分を共通スクリプトに直接適用しない。
- [機械記録](checks.json) の `archiveSha256`・`edition` が対象版。共通照合の `contentHash` は標準コードと組版入力に対する値で、一時ドライバーの差分は含まない。実際の計測コード、一時ドライバー、座標ファイルは `svgMeasurement` で別に照合する。[日本語](catalog-383-ja.svg-links.json)・[英語](catalog-383-en.svg-links.json) の座標ファイルに入力HTMLのハッシュを含む。生成後、両言語の版と図中の注釈を検査して冊子を配置し、版情報へ383のみ追記した。[紙面点検](../pdf-stage2.md)・[第2段階の判定](../../PREPARATION_REVIEW.md) も参照。

## 再現する場合

通常は共通の準備コマンドで同一版を再利用する。以下は当時の座標を再現するための手順。383の登録・案内・記事・図が揃い、同じ依存関係でビルド済みの作業場で、リポジトリ直下から実行する。Python は [共通のPDF環境](../../../../scripts/pdf/README.md) に従い `PDF_PYTHON` と必要なライブラリの検索先を設定する。作業用の出力先は `tmp/pdfs/` なので、以前の検査記録を保持する場合は別の作業場を使う。

```sh
archive=coordination/catalog-383/review/pdf-geometry
work=tmp/catalog-preparation/383/replay/geometry
mkdir -p "$work"
cp "$archive/derive.py" "$archive/measure.py" "$work/"
python3 "$work/derive.py"
PDF_EDITION_DATE=2026-12-13 node "$work/render.mjs" --catalog 383
for lang in ja en
do
  cmp "$archive/catalog-383-$lang.svg-links.json" "tmp/pdfs/catalog-383-$lang.svg-links.json"
done
```

作業用フォルダの深さを元の実行と揃えることで相対 import と一時ドライバーのハッシュが一致する。出力先は一時フォルダの `edition.json` と `tmp/pdfs/` であり、配布用PDFと共通版情報は更新しない。比較するのは組版HTML、座標、リンクと対象版。再生成したPDFは依存環境や生成時刻でバイト列が変わり得る。採用版を変更した場合は版情報と再ビルド、紙面・リンクの再確認が必要。
