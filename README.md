# Fermentation Speech Studio

依存なしでそのまま開ける、プレゼン練習用の静的アプリです。
見た目はスマホ固定の縦長レイアウトです。

## 使い方

1. `index.html` をブラウザで開きます。
2. `単文モード` では1文ずつ再生し、`覚えた / 保留 / 覚えてない` を付けます。
3. `音読モード` では passage 全体をまとめて表示し、元の passage 音声で練習します。
4. `復習モード` では `保留 / 覚えてない` の文だけが出ます。
5. `ラジオモード` では passage 音声だけを連続再生できます。

## 音声ファイル

### 単文モード用

単文音声は `audio/line-xx.mp3` で置きます。

- `audio/line-01.mp3`
- `audio/line-02.mp3`
- `audio/line-03.mp3`
- `audio/line-04.mp3`
- `audio/line-05.mp3`
- `audio/line-06.mp3`
- `audio/line-07.mp3`
- `audio/line-08.mp3`
- `audio/line-09.mp3`
- `audio/line-10.mp3`
- `audio/line-11.mp3`
- `audio/line-12.mp3`
- `audio/line-13.mp3`
- `audio/line-14.mp3`
- `audio/line-15.mp3`
- `audio/line-16.mp3`
- `audio/line-17.mp3`
- `audio/line-18.mp3`
- `audio/line-19.mp3`
- `audio/line-20.mp3`
- `audio/line-21.mp3`
- `audio/line-22.mp3`
- `audio/line-23.mp3`
- `audio/line-24.mp3`
- `audio/line-25.mp3`
- `audio/line-26.mp3`
- `audio/line-27.mp3`
- `audio/line-28.mp3`
- `audio/line-29.mp3`
- `audio/line-30.mp3`
- `audio/line-31.mp3`
- `audio/line-32.mp3`

### 音読モード / ラジオモード用

passage 音声は元ファイルのまま使います。

- `audio/4.mp3`
- `audio/5.mp3`
- `audio/6.mp3`
- `audio/7.mp3`

別名にしたい場合は [`app.js`](/Users/eight/Documents/KATE/app.js) の `SCRIPT_ITEMS` または `PASSAGES` を編集してください。

## カスタマイズ

- 原稿テキスト: [`app.js`](/Users/eight/Documents/KATE/app.js) の `text`
- 発音記号: [`app.js`](/Users/eight/Documents/KATE/app.js) の `ipa`
- 音声パス: [`app.js`](/Users/eight/Documents/KATE/app.js) の `audio`
- タグ番号: [`app.js`](/Users/eight/Documents/KATE/app.js) の `tag`
