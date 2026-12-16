# [Flexoki](https://stephango.com/flexoki) for [VitePress](https://vitepress.dev)

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![License][license-src]][license-href]

An inky, warm [Flexoki](https://stephango.com/flexoki) color theme for [VitePress](https://vitepress.dev) — pure CSS, zero runtime JS, with built-in light & dark palettes and 8 switchable accent colors.

> Works with VitePress `1.x` and `2.x`.

## Usage

1. Install the package:

```sh
pnpm add -D vitepress-theme-flexoki
# or: npm i -D vitepress-theme-flexoki
```

2. Import it in your VitePress theme entry:

```ts
// .vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import 'vitepress-theme-flexoki'

export default DefaultTheme
```

> `import 'vitepress-theme-flexoki/index.css'` is also supported.

## Accent Colors

The default brand accent is **cyan**. Switch to any of the 8 Flexoki hues by importing an accent stylesheet right after the base theme:

```ts
// .vitepress/theme/index.ts
import DefaultTheme from 'vitepress/theme'
import 'vitepress-theme-flexoki'
import 'vitepress-theme-flexoki/accents/orange.css'

export default DefaultTheme
```

Available presets: `red`, `orange`, `yellow`, `green`, `cyan`, `blue`, `purple`, `magenta`.

All Flexoki palette tokens (`--flexoki-paper`, `--flexoki-black`, `--flexoki-base-*`, `--flexoki-<hue>-*`) are also exposed on `:root` if you want to customize individual VitePress variables.

<details>
<summary>Manual install</summary>

Copy [index.css](./index.css) into your theme folder and import it.

</details>

## Previews

![flexoki light](./public/light.png)

![flexoki dark](./public/dark.png)

## Development

```sh
pnpm dev      # start the demo VitePress site
pnpm check    # format check + CSS token tests + site build + publint
pnpm release  # bump version & tag via bumpp (npm publish runs in CI via Trusted Publishing)
```

## Credits

- [Flexoki](https://stephango.com/flexoki) palette by [Steph Ango](https://stephango.com)

## License

[MIT](https://github.com/mancuoj/vitepress-theme-flexoki/blob/main/LICENSE) License © 2025-PRESENT [Mancuoj](https://github.com/mancuoj)

<!-- Badges -->

[npm-version-src]: https://img.shields.io/npm/v/vitepress-theme-flexoki?style=flat&colorA=18181b&colorB=1f6feb
[npm-version-href]: https://npmjs.com/package/vitepress-theme-flexoki
[npm-downloads-src]: https://img.shields.io/npm/dm/vitepress-theme-flexoki?style=flat&colorA=18181b&colorB=1f6feb
[npm-downloads-href]: https://npmjs.com/package/vitepress-theme-flexoki
[license-src]: https://img.shields.io/github/license/mancuoj/vitepress-theme-flexoki.svg?style=flat&colorA=18181b&colorB=1f6feb
[license-href]: https://github.com/mancuoj/vitepress-theme-flexoki/blob/main/LICENSE
