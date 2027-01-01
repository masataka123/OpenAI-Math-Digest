# 漫画掲載の実行記録

状態: ready

対象: 158・376・388・389・390・391

| 工程 | 状態 | 実行時間 |
|---|---|---|
| images | passed | 9786 ms |
| registration | passed | 28 ms |
| tests | passed | 53633 ms |
| image-tests | passed | 1068 ms |
| citations | passed | 1894 ms |
| build | passed | 23054 ms |
| links | passed | 2776 ms |
| pdf | passed | 42647 ms |

実測は各機械処理の時間です。対象範囲の判断・目視・AIの操作間隔は含みません。
Git作業場所のテストは今回実行しました。その他のテストは今回実行しました。

全件に補足あり（6/6件）。


## 容量の準備時記録

| 計測時点 | 作業場所全体 | tmp | ディスク空き |
|---|---:|---:|---:|
| 開始前 | 4.75 GB | 0.05 GB | 90.88 GB |
| 生成後 | 7.60 GB | 2.81 GB | 87.97 GB |

- 作業場所全体が開始前から2.85 GB増えています。storage:report と storage:audit で保存対象と管理外出力を確認してください。
- tmpが開始前から2.76 GB増えています。storage:report と storage:audit で保存対象と管理外出力を確認してください。

このreport.storageは公開記録に含める準備時の値です。整理後の最終値は通常リポジトリの非公開領域 .digest-private/storage/comics/6bc0059e0dda363cf8d635cda91afb05.json に別保存し、statusで表示します。未公開・中断・管理外の出力と検査記録は保持します。

次: 公開指示があれば publish --authorized。既存版の確認だけなら verify。

状態確認: /Users/iwai/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node scripts/comics/run.mjs status --run "coordination/comics/runs/ja-20270101-158-391"

