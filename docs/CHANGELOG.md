# Changelog

Releases of this maintained version. Earlier releases are listed in the [original repository](https://github.com/thomasloven/lovelace-layout-card/releases).

## 2.6.2 - 2026-12-29

### Fixed

- The visual editor of `gap-card` shows its fields again. It was empty on current Home Assistant versions

## 2.6.1 - 2026-12-28

### Fixed

- The "Add card" button in edit mode is visible again, shows its label and no longer covers the last card ([#2](https://github.com/macokay/lovelace-layout-card/issues/2))

## 2.6.0 - 2026-12-28

### Added

- `card_margin` now works in `grid-layout` ([#3](https://github.com/macokay/lovelace-layout-card/issues/3)). If a grid already has `card_margin` in its configuration, it was ignored before and now takes effect, so cards may move. It can not be set inside `mediaquery`.

### Fixed

- Missing spaces in the help text of the view editor ([#5](https://github.com/macokay/lovelace-layout-card/issues/5), [upstream #331](https://github.com/thomasloven/lovelace-layout-card/pull/331) by SoCuul)
- Help links point to this repository

## 2.5.1 - 2026-12-28

### Fixed

- A `custom:layout-card` without `layout_type` no longer throws errors while loading ([#1](https://github.com/macokay/lovelace-layout-card/issues/1))

## 2.5.0 - 2026-12-28

First release of this maintained version, based on 2.4.7.

### Added

- View badges and view header in all layouts

### Fixed

- Edit controls for badges and header on newer Home Assistant frontends
- Empty vertical space in columns ([upstream #347](https://github.com/thomasloven/lovelace-layout-card/pull/347) by adamscybot)
- Error when a view is closed while still loading ([upstream #351](https://github.com/thomasloven/lovelace-layout-card/pull/351) by SeoFood)
- Visibility conditions on cards inside `layout-card` ([upstream #352](https://github.com/thomasloven/lovelace-layout-card/pull/352) by SeoFood)
- Masonry layout inside `layout-card` ([upstream #355](https://github.com/thomasloven/lovelace-layout-card/pull/355) by Konstantinos Thermos)
