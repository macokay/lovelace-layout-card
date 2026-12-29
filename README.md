# layout-card

Get more control over the placement of cards in Home Assistant dashboards.

This is the maintained version of [Thomas Lovén's layout-card](https://github.com/thomasloven/lovelace-layout-card), which has had no release since October 2025. It is not an official handover. We try to keep it working on new Home Assistant releases and to help with issues and pull requests. This is done in spare time, and large new features are not planned. See the [changelog](https://github.com/macokay/lovelace-layout-card/blob/master/docs/CHANGELOG.md).

## Installation

Card and layout names are unchanged, so your dashboards keep working.

1. If you have the original layout-card installed, remove it in **Settings → Marketplace**.
2. Choose **Add from link** and paste `https://github.com/macokay/lovelace-layout-card`.
3. Download layout-card and reload the browser.

Before Home Assistant 2026.11, this was done in HACS, under **Custom repositories**.

## Get started

1. Edit your dashboard and click the pencil next to the view name.
2. Choose **Masonry (layout-card)** as **View type** and save. The view looks as before.
3. Enter this under **Layout options** to get more, narrower columns:

```yaml
width: 300
max_cols: 10
```

## What you get

| | |
| --- | --- |
| [View layouts](https://github.com/macokay/lovelace-layout-card/blob/master/docs/layouts.md) | Masonry, horizontal, vertical and grid, with view badges and view header |
| [`layout-card`](https://github.com/macokay/lovelace-layout-card/blob/master/docs/cards.md#layout-card) | Any of the layouts inside a card |
| [Card options](https://github.com/macokay/lovelace-layout-card/blob/master/docs/cards.md#card-layout-options) | Column, grid placement and visibility for each card |
| [`layout-break` and `gap-card`](https://github.com/macokay/lovelace-layout-card/blob/master/docs/cards.md#layout-break-card) | Break a column or add empty space |

## Problems and contributions

[Open an issue](https://github.com/macokay/lovelace-layout-card/issues) with your Home Assistant version, your layout-card version, the smallest YAML that shows the problem and any errors from the browser console. To send a fix, see [how to contribute](https://github.com/macokay/lovelace-layout-card/blob/master/.github/CONTRIBUTING.md).

## Credits

layout-card is written by Thomas Lovén and released under the [MIT license](https://github.com/macokay/lovelace-layout-card/blob/master/LICENSE.txt). If you want to thank the original author:

<a href="https://www.buymeacoffee.com/uqD6KHCdJ" target="_blank"><img src="https://www.buymeacoffee.com/assets/img/custom_images/white_img.png" alt="Buy Me A Coffee" style="height: auto !important;width: auto !important;" ></a>
