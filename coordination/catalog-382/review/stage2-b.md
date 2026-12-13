# 382 第2段階　01・02 の式番号の独立照合

2026-12-13 JST、担当 b（gpt-6.3-astra / high 指定）。本部による日英の式番号変更を、第1段階の受領記事と同じ原典で照合した。**3式・日英計6箇所とも、数式、条件、番号の変更なし。**

## 記事の同一性

review/stage2-labels.json の4件を対象に、変更後の記事ファイルの SHA-256 と finalSha256 の一致を確認した。各番号が各言語に一度ずつあることを確かめ、メモリ上で式末の `\qquad\text{(番号)}` だけを `\tag{番号}` に戻した。復元した全文の SHA-256 は、全4件で initialSha256 および review/receipt.json（2026-12-13T00:24:22.344Z）の同じ paperId・lang の articleSha256 と一致した。増分は番号当たり9バイト。日英の対応する数式行も番号を含めてバイト単位で一致した。

| 記事・言語 | 番号 | 第1段階の受領値と復元値 | 第2段階の実測値 |
|---|---|---|---|
| 01 en | 1.1 | aa4c5e19421116034e1eb7f8a87ffb42b34c837a3e5c106df8c164cb745525ac | df361558c87d2fac79bf29defb00faa0091acf97b7b43a100bae882282f0fc51 |
| 01 ja | 1.1 | 24c9c78ab8b997ae7e3ccc8df6f437f766ef57ba395d5a3d81c0a2f9d0efea25 | 3da6d454dbb225b7ca8d40273de7ff1898529d12c8ed6ad3e5dd02393daaa5cd |
| 02 en | H1, H2 | db26c19151e2d2853dab884d0ab6d5ee087419cae797735c464470221976a1f8 | 81e06ab9b58ebce9abea613afb37e3a41b39fbf577cc1aafff9a44373fab3dfc |
| 02 ja | H1, H2 | f015c34e8f3fb52b0890f6fe5b003b1aab7cdbba70f8549c6d5a84b6619a47e8 | f6669b2bdcd6ae227de9124514da3ee0b01f54f93ef360a662a599defea2a95a |

## 原典と照合した箇所

- **01 Arithmetic tensor geometry** の日英 article.*.md 17–23行、原典 Theorem 1.1 pp. 2–3、特に p. 3 の (1.1) の括弧を誌面画像でも確認。$Y=Z+G+L$、各成分の格子 $2^{-b}\mathbb Z,2^q\mathbb Z$、整数 $b\ge0,q\ge1$、二進対数での $\alpha=\log(1+3\|L\|_F/\|Y\|_F)$、$\beta=b/(b+q)$ と $\alpha+\beta<1$ が対応する。左辺で $1-\alpha-\beta$ が差 $\mathcal P(Y)-\mathcal P(Z)$ 全体に掛かり、右辺は $(\alpha+\beta)\operatorname{diam}(S)\log D_Y+\Delta(S)\log 3$。$D_Y$ は零を含む全成分数。
- **02 Adelic comparison for tensors and Hodge filtrations** の日英 article.*.md 39–45行、原典 §H1c p. 182 の (H1)。各埋め込み集合の質量が $\delta=\delta_k>0$ 以上、拡大時には全延長を採用。高さ条件は $1+\log k+h_b+A=o(\delta S)$。
- **02** の日英 article.*.md 47–53行、原典 Theorem H.1(1)–(2) p. 182 の (H2)。試験全体に共通の選択に対する変位の二乗の共通極限が $2\lim H(gE\mid E)/r$ 以上。基準側の全成分の同時一様ラベル、ブロックの上位桁だけを読む $E$、自然対数での条件付きエントロピー、係数2と分母 $r$ を確認した。原典では左辺を直前の文で示し、記事では不等式に含めている。

対象は式番号変更による内容差分。サイト変更、ビルド、図・冊子生成や表示検査は行っていない。
