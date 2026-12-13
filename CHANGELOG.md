<!-- markdownlint-disable first-line-h1 line-length -->
## v2.5.3

*2026-12-13*

**Changed**

- Upgrade dependencies

## v2.5.2

*2026-11-29*

**Fixed**

- [`Line-highlight`](https://prismjs.com/plugins/line-highlight/) for the last line when re-highlighting a code block highlighted by [Extension:SyntaxHighlight](https://www.mediawiki.org/wiki/Extension:SyntaxHighlight)
- Incompatibility with AJAX-based previews
- TypeError when Wikitext code contains `\r` characters

## v2.5.1

*2026-11-08*

**Fixed**

- Console warning due to missing source map

## v2.5.0

*2026-10-31*

**Added**

- Active style when clicking on line numbers

**Removed**

- Support for Node.js 20

## v2.4.0

*2026-10-20*

**Added**

- Double-click or set [`Prism.reHighlight`](./README.md#re-highlight-syntaxhighlight) to re-highlight a code block already highlighted by [Extension:SyntaxHighlight](https://www.mediawiki.org/wiki/Extension:SyntaxHighlight)
- Highlight Vue code blocks

**Fixed**

- Highlighting for `list-range` tokens in Wikitext code blocks
- Intermittent conflicts between the [`line-numbers`](https://prismjs.com/plugins/line-numbers/) and [`line-highlight`](https://prismjs.com/plugins/line-highlight/) plugins when used together in a code block
- Style conflicts due to the `line-highlight` plugin in Wikitext code blocks

## v2.3.1

*2026-08-17*

**Added**

- Inline [HWB colors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hwb) in Wikitext code blocks

## v2.3.0

*2026-07-06*

**Added**

- Highlight parameters of `<dynamicpagelist>`, `<inputbox>` and `<seo>` extension tags in Wikitext code blocks

## v2.2.1

*2026-06-09*

**Fixed**

- Browser syntax highlighting for Wikitext code blocks when there are `<score>` extension tags

## v2.2.0

*2026-06-01*

**Changed**

- [WikiLint](https://www.npmjs.com/package/wikilint) and [WikiParser-Node](https://www.npmjs.com/package/wikiparser-node) are now declared as optional peer dependencies

## v2.1.1

*2026-05-20*

**Added**

- An English version of the [README](./README.md) file

**Changed**

- Upgrade dev dependencies to resolve version conflicts

## v2.1.0

*2026-04-18*

**Changed**

- [WikiLint](https://www.npmjs.com/package/wikilint) is now a dev dependency instead of a direct dependency, so users are expected to manually install either WikiLint or [WikiParser-Node](https://www.npmjs.com/package/wikiparser-node) to use this package in a Node.js environment.

## v2.0.0

*2026-03-26*

**Changed**

- When used in a Node.js environment, the package now exports ESM modules only.

## v1.3.1

*2026-03-02*

**Changed**

- Performance optimization for Wikitext highlighting

## v1.3.0

*2026-02-05*

**Changed**

- The default CDN for loading the [Prism](https://prismjs.com/) library is now https://fastly.jsdelivr.net

## v1.2.1

*2026-01-28*

**Fixed**

- Do not highlight language conversion-like syntax (i.e., `-{}-`) on a MediaWiki site where language conversion is disabled

## v1.2.0

*2025-12-29*

**Added**

- Allow users to [specify](./README.md#cdn) the [jsDelivr CDN](https://www.jsdelivr.com/network)

## v1.1.0

*2025-12-20*

**Added**

- Auto-linking for `<categorytree>` in Wikitext code blocks

## v1.0.1

*2025-11-18*

**Changed**

- When used in a Node.js environment, the default export function now requires the [`Prism`](https://prismjs.com/) instance as the first argument and the [WikiParser-Node](https://www.npmjs.com/package/wikiparser-node)/[WikiLint](https://www.npmjs.com/package/wikilint) module as the second argument.

## v0.5.0

*2025-11-15*

**Added**

- Prism-Wiki now supports Node.js environments
- Auto-linking for the `src` attribute of `<templatestyles>` extension tags in Wikitext code blocks
- Auto-linking for Scribunto module invocations in Wikitext code blocks
- Auto-linking for magic links (`ISBN`, `PMID` and `RFC`) in Wikitext code blocks

**Fixed**

- Auto-linking for gallery images in Wikitext code blocks

## v0.4.5

*2025-10-22*

**Changed**

- Styles for `<tvar>` names in Wikitext code blocks

## v0.4.4

*2025-09-26*

**Added**

- Highlight `<tvar>` tags in Wikitext code blocks

## v0.4.3

*2025-06-09*

**Changed**

- Template modifiers (e.g., `subst:`) are now highlighted as magic words in Wikitext code blocks

## v0.4.2

*2025-04-16*

**Added**

- Support [Extension:Translate](https://www.mediawiki.org/wiki/Extension:Translate) in Wikitext code blocks

## v0.4.1

*2025-03-24*

**Fixed**

- Remove invisible characters `\0` and `\x7F` from Wikitext code blocks

## v0.4.0

*2025-03-09*

**Added**

- JSON/Math/LilyPond content of extension tags (`templatedata`, `maplink`, `mapframe`, `math`, `chem`, `ce`, and `score`) is now highlighted in Wikitext code blocks

**Fixed**

- Class names for code blocks can now be case-insensitive

## v0.3.4

*2025-01-16*

**Fixed**

- No inline colors for HTML entity numbers in Wikitext code blocks

## v0.3.3

*2024-11-03*

**Fixed**

- Tokens inside image parameters in Wikitext code blocks are now highlighted correctly
- Only well-defined wiki links are auto-linked in Wikitext code blocks

**Changed**

- Inline colors for argument default values in Wikitext code blocks

## v0.3.2

*2024-10-30*

**Changed**

- Style hyperlinks with `text-decoration: underline` in code blocks

## v0.3.1

*2024-10-27*

**Added**

- Use `data-line` attribute to highlight lines in code blocks

**Fixed**

- CSS precedence for some MediaWiki skins

**Changed**

- Inline colors for parameter values in Wikitext code blocks

## v0.3.0

*2024-10-27*

**Added**

- Auto-linking for URLs and wiki links in code blocks

## v0.2.1

*2024-10-26*

**Added**

- Double-click to highlight a code block without predefined language

**Fixed**

- Load [user-specified plugins](./README.md#relative-paths-of-plugins) that depend on certain languages

## v0.2.0

*2024-10-26*

**Added**

- Inline colors for Wikitext code blocks

## v0.1.1

*2024-04-18*

**Fixed**

- Missing alias `js` for JavaScript

## v0.1.0

*2024-04-17*

**Added**

- Clickable line numbers in code blocks that modify the hash of the URL

**Changed**

- Highlight Wikitext syncronously

## v0.0.5

*2024-04-10*

**Added**

- Highlight JSDoc comments in JavaScript code blocks

## v0.0.4

*2024-03-25*

**Fixed**

- Use `white-space: pre-wrap` for Wikitext

**Changed**

- Highlight style for Wikitext
- Use [Prism's default theme](https://github.com/PrismJS/prism/blob/master/themes/prism.css)

## v0.0.3

*2024-03-24*

**Added**

- Allow users to specify the [theme](./README.md#theme) and [plugins](./README.md#relative-paths-of-plugins)
- Automatically load the site-specific parser configuration for Wikitext

## v0.0.0

*2024-03-21*

First published version
