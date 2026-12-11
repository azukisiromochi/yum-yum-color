# yum-yum COLOR

[English](README.md)

![yum-yum COLOR](https://user-images.githubusercontent.com/45185896/51598393-c54c7100-1f40-11e9-98f5-32c22189019f.png)

[yum-yum COLOR](https://yumyumcolor.com/) は、直感的に配色を選べる Web アプリです。日本の色彩教育で使われる表色系 PCCS（日本色研配色体系）をもとにしています。

## できること

- **色相とトーン:** 12 色相の色相環から色相を、PCCS の 12 トーンからトーンを選べます。
- **5 つの配色技法:** 選んだ色をもとに、ダイアード（補色）、トライアド、スプリット・コンプリメンタリー、アナロジー、テトラードの配色を作ります。
- **3 つのプレビュー:** アプリ画面、タイポグラフィ、額縁の絵で配色の見え方を確かめられます。額縁の絵は 3 枚のうち 1 枚で、ページを開いたときに決まります。
- **コピー:** 色をクリックすると HEX のカラーコードをクリップボードにコピーします。

PWA にも対応しているので、スマホやパソコンにインストールして使えます。

## 技術スタック

- [Nuxt 4](https://nuxt.com/)（Vue 3）。静的サイトとして出力します（`ssr: false`、`nuxt generate`）
- 選んだ色相とトーンの管理に [Pinia](https://pinia.vuejs.org/)
- 素の CSS（Sass や UI フレームワークは使いません）。スマホとタブレット向けのレイアウト（幅 1023px まで）は CSS のメディアクエリで切り替えます。
- PCCS の色データは `shared/pccs.js` の 1 か所にまとめています。ローカルの小さな Nuxt モジュール（`modules/pccs-colors.js`）が、ビルド時にここから色の CSS クラスを作ります。
- アニメーションに [anime.js](https://animejs.com/)、アイコンに [Font Awesome](https://fontawesome.com/)、PWA に [@vite-pwa/nuxt](https://vite-pwa-org.netlify.app/frameworks/nuxt)

## ローカルでの開発

Node.js 22 が必要です（Netlify と同じバージョンで、`netlify.toml` で指定しています）。

```sh
git clone https://github.com/azukisiromochi/yum-yum-color.git
cd yum-yum-color
npm install

npm run dev       # 開発サーバー（http://localhost:3000）
npm run lint      # ESLint
npm run generate  # 静的ビルド（.output/public に出力）
npm run preview   # 静的ビルドをローカルで表示
```

## 見た目のテスト

`visual/` フォルダはアプリとは別の npm パッケージです。[Playwright](https://playwright.dev/) で主な画面（デスクトップとモバイルで計 18 枚）のスクリーンショットを撮り、`visual/baseline/` に保存した基準画像と比べます。変更しても見た目が変わっていないことを確かめるためのものです。

```sh
cd visual
npm ci
npx playwright install chromium

# サイトを基準画像と比べる（既定は https://yumyumcolor.com）
VISUAL_BASE_URL=http://localhost:4173 npm run compare

# サイトから基準画像を撮り直す
npm run capture
```

フォントの見え方は OS によって違うため、基準画像の作成と比較は GitHub Actions で行います。詳しくは [visual/README.md](visual/README.md)（英語）を見てください。

## CI とデプロイ

- **CI**（`.github/workflows/ci.yml`）: プルリクエストごとに lint と `npm run generate` を実行します。
- **見た目のテスト**（`.github/workflows/visual.yml`）: プルリクエストごとにアプリをビルドし、基準画像と比べます。手動実行で、デプロイプレビューなど任意の URL とも比べられます。
- **Netlify:** サイトは Netlify で公開しています（設定は `netlify.toml`）。プルリクエストごとにデプロイプレビューが作られ、`master` にマージすると [yumyumcolor.com](https://yumyumcolor.com/) に反映されます。

## 生まれたきっかけ

yum-yum COLOR は、作者が色彩検定の勉強をしていたときに作ったアプリです。くわしい経緯は[作者の Qiita 記事](https://qiita.com/azukisiromochi/items/4d07e1b247baed01f11b)にあります。

## クレジット

額縁の中の花輪とアールデコの女性は、LittleDream が提供するパブリックドメインの画像をなぞって作りました。

## 応援

このツールが役に立ったら、コーヒーを 1 杯おごってもらえるとうれしいです。☕

<a href="https://www.buymeacoffee.com/azukisiromochi"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50" width="178"></a>

## ライセンス

yum-yum COLOR は [MIT](LICENSE) ライセンスで公開しています。
