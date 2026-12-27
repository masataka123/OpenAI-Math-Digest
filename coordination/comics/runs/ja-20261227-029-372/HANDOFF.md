# 漫画掲載の実行記録

状態: ready

対象: 029・080・084・096・115・188・212・328・372

| 工程 | 状態 | 実行時間 |
|---|---|---|
| images | passed | 7843 ms |
| registration | passed | 41 ms |
| tests | passed | 54585 ms |
| image-tests | passed | 1567 ms |
| citations | passed | 3308 ms |
| build | passed | 24172 ms |
| links | passed | 3104 ms |
| pdf | passed | 45191 ms |

実測は各機械処理の時間です。対象範囲の判断・目視・AIの操作間隔は含みません。

## 容量の準備時記録

| 計測時点 | 作業場所全体 | tmp | ディスク空き |
|---|---:|---:|---:|
| 開始前 | 4.67 GB | 0.05 GB | 37.20 GB |
| 生成後 | 7.42 GB | 2.74 GB | 33.30 GB |

- 作業場所全体が開始前から2.75 GB増えています。storage:report と storage:audit で保存対象と管理外出力を確認してください。
- tmpが開始前から2.69 GB増えています。storage:report と storage:audit で保存対象と管理外出力を確認してください。

このreport.storageは公開記録に含める準備時の値です。整理後の最終値は通常リポジトリの非公開領域 .digest-private/storage/comics/567f820868ed3575805294708d205d6f.json に別保存し、statusで表示します。未公開・中断・管理外の出力と検査記録は保持します。

次: 公開指示があれば publish --authorized。既存版の確認だけなら verify。

再開: /Users/iwai/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node scripts/comics/run.mjs prepare --run "coordination/comics/runs/ja-20261227-029-372"

