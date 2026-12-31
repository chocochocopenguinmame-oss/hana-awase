# 花あわせ｜小倉百人一首

全100首の四択クイズ。短い現代語訳、ひらがな表示、中断と復習に対応。

## GitHub Pages で公開するとき

通常、公開したゲームは誰でも閲覧できます。公開してよい場合のみ進めてください。

1. GitHub で空のリポジトリ（例 hana-awase）を作ります。
2. ZIPを解凍し、ファイル8個をまとめて Upload files から登録し、Commit changes を押します。リポジトリを開いてすぐ index.html が見える位置に置きます。
3. Settings → Pages → Build and deployment で Deploy from a branch を選択。main と / (root) を選んで Save。
4. 公開が完了したら Pages の Visit site から開きます。

## iPhone

Safariで公開先を開き、共有 → ホーム画面に追加 → Webアプリとして開くをオン → 追加。
追加したアイコンから最初はオンラインで開き、「オフラインでも遊べます」の表示を確認します。
機内モードで再起動して遊べるか試してみてください。ZIP内のHTMLを直接開いてもオフライン用の登録はできません。

中断記録は端末内に保存されます。元のサイトから自動移行はされません。端末のサイトデータを消した場合は再びオンラインで起動してください。
更新する場合は sw.js の version=prefix+'1' の数字を上げ、変更したファイルと一緒に登録してください。開いているゲームをすべて閉じて再度起動すると更新されます。

[原歌・読みの参考](https://ja.wikisource.org/wiki/小倉百人一首) ／ [GitHub Pages 設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) ／ [Apple ガイド](https://support.apple.com/ja-jp/guide/iphone/iphea86e5236/ios)
