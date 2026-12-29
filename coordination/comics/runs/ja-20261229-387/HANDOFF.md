# 漫画掲載の実行記録

状態: ready

対象: 387

| 工程 | 状態 | 実行時間 |
|---|---|---|
| images | passed | 3355 ms |
| registration | passed | 32 ms |
| tests | passed | 56710 ms |
| image-tests | passed | 1728 ms |
| citations | passed | 2837 ms |
| build | passed | 22569 ms |
| links | passed | 3810 ms |
| pdf | passed | 43593 ms |

実測は各機械処理の時間です。対象範囲の判断・目視・AIの操作間隔は含みません。
Git作業場所のテストは今回実行しました。その他のテストは今回実行しました。

全件に補足あり（1/1件）。


## 容量の準備時記録

| 計測時点 | 作業場所全体 | tmp | ディスク空き |
|---|---:|---:|---:|
| 開始前 | 4.73 GB | 0.05 GB | 120.01 GB |
| 生成後 | 7.45 GB | 2.75 GB | 115.92 GB |

- 作業場所全体が開始前から2.71 GB増えています。storage:report と storage:audit で保存対象と管理外出力を確認してください。
- tmpが開始前から2.70 GB増えています。storage:report と storage:audit で保存対象と管理外出力を確認してください。

このreport.storageは公開記録に含める準備時の値です。整理後の最終値は通常リポジトリの非公開領域 .digest-private/storage/comics/7955f17c93c9a377e411862e3813d981.json に別保存し、statusで表示します。未公開・中断・管理外の出力と検査記録は保持します。

次: 公開指示があれば publish --authorized。既存版の確認だけなら verify。

状態確認: /Users/iwai/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node scripts/comics/run.mjs status --run "coordination/comics/runs/ja-20261229-387"

