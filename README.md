# yum-yum COLOR

[日本語](README.ja.md)

![yum-yum COLOR](https://user-images.githubusercontent.com/45185896/51598393-c54c7100-1f40-11e9-98f5-32c22189019f.png)

[yum-yum COLOR](https://yumyumcolor.com/) is a web app for picking colour schemes by feel. It is built on PCCS (Practical Color Co-ordinate System), the colour system used in Japanese colour education.

## What it does

- **Hue and tone:** pick a hue on the 12-hue circle and one of the 12 PCCS tones.
- **Five colour schemes:** Dyad (complementary), Triad, Split-complementary, Analogous and Tetrad, built from the colour you picked.
- **Three previews:** see each scheme on a small app screen, a type specimen and a picture frame. The frame shows one of three pictures, picked when the page opens.
- **Copy:** click a colour to copy its HEX code to the clipboard.

It also works as a PWA, so it can be installed on a phone or a computer.

## Tech stack

- [Nuxt 4](https://nuxt.com/) (Vue 3), built as a static site (`ssr: false`, `nuxt generate`)
- [Pinia](https://pinia.vuejs.org/) for the selected hue and tone
- Plain CSS (no Sass, no UI framework). The page uses CSS media queries for the phone and tablet layout (up to 1023px wide).
- PCCS colour data in one place: `shared/pccs.js`. A small local Nuxt module (`modules/pccs-colors.js`) turns it into the colour CSS classes at build time.
- [anime.js](https://animejs.com/) for animations, [Font Awesome](https://fontawesome.com/) for icons, [@vite-pwa/nuxt](https://vite-pwa-org.netlify.app/frameworks/nuxt) for the PWA

## Local development

You need Node.js 22 (the version Netlify uses, set in `netlify.toml`).

```sh
git clone https://github.com/azukisiromochi/yum-yum-color.git
cd yum-yum-color
npm install

npm run dev       # development server at http://localhost:3000
npm run lint      # ESLint
npm run generate  # static build in .output/public
npm run preview   # serve the static build locally
```

## Visual tests

The `visual/` folder is a separate npm package that uses [Playwright](https://playwright.dev/) to take screenshots of the main screens (desktop and mobile, 18 in total) and compare them with the saved baseline in `visual/baseline/`. It checks that changes keep the site looking the same.

```sh
cd visual
npm ci
npx playwright install chromium

# Compare a site with the baseline (default: https://yumyumcolor.com)
VISUAL_BASE_URL=http://localhost:4173 npm run compare

# Rewrite the baseline from a site
npm run capture
```

Fonts differ between operating systems, so the baseline is made and compared on GitHub Actions. See [visual/README.md](visual/README.md) for details.

## CI and deployment

- **CI** (`.github/workflows/ci.yml`): every pull request runs lint and `npm run generate`.
- **Visual** (`.github/workflows/visual.yml`): every pull request builds the app and compares it with the baseline. It can also be run by hand against any URL, such as a deploy preview.
- **Netlify:** the site is hosted on Netlify (settings in `netlify.toml`). Each pull request gets a deploy preview, and merging into `master` deploys [yumyumcolor.com](https://yumyumcolor.com/).

## Background

yum-yum COLOR was made while the author was studying for 色彩検定, a Japanese colour certification. The story behind it is in [the author's Qiita article](https://qiita.com/azukisiromochi/items/4d07e1b247baed01f11b) (Japanese).

## Credits

The flower wreath and the Art Deco lady in the picture frame are traced from public-domain images provided by LittleDream.

## Support

If this tool saves you time, you can buy me a coffee. Thank you! ☕

<a href="https://www.buymeacoffee.com/azukisiromochi"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50" width="178"></a>

## License

yum-yum COLOR is released under the [MIT](LICENSE) license.
