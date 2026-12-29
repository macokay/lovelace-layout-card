# Cards and card options

[Back to the README](../README.md) · [Layouts](layouts.md)

## layout-card

If needed, any layout can also be used inside a lovelace-card by using `layout-card`:

```yaml
type: custom:layout-card
layout_type: custom:masonry-layout
layout:
  width: 300
  max_cols: 10
cards: ...
```

`layout-card` will take its `cards` and place them within itself according to the specified layout.

`layout:` takes the same options as in the view configuration for a layout.

> NOTE: Please be aware that `layout-card` is itself a CARD, and cannot be wider than any other cards in the same view. \
> All cards you specify within it must fit inside this same width. \
> Thus `layout-card` is of limited use except in [panel mode](https://www.home-assistant.io/lovelace/panel/).

> NOTE 2: The "default" layout option for layout-card (which you'll see if you're using the GUI lovelace editor) uses the default layout engine of lovelace. It's basically the same as the Horizontal layout, but without any options, without being able to hide cards and with the number of columns based on the width of the window rather than the layout-card. \
> It is not recommended, but it is there.

## Card layout options

For some layout types, special options can be attached to each card. This is done in the `view_layout` parameter, e.g:

```yaml
type: entities
entities:
  - light.bed_light
view_layout:
  column: 2
```

## Card visibility

Individual cards can be displayed or hidden with the `view_layout` option `show`, e.g:

```yaml
- type: entities
  title: Always show
  ...
  view_layout:
    show: always
- type: entities
  title: Never show
  ...
  view_layout:
    show: never
```

To show a card only on some screens, use a media query:

```yaml
type: entities
title: Show on some screens
...
view_layout:
  show:
    mediaquery: <mediaquery>
```

This card will only be displayed if the [@media rule](https://www.w3schools.com/cssref/css3_pr_mediaquery.asp) `<mediaquery>` is a match.

Example:

```yaml
- type: markdown
  content: |
    This is only shown on screens more than 800 px wide
  view_layout:
    show:
      mediaquery: "(min-width: 800px)"
- type: markdown
  content: |
    This is only shown on screens less than 400 px wide
  view_layout:
    show:
      mediaquery: "(max-width: 400px)"
- type: markdown
  content: |
    This is only shown on touch screen devices
  view_layout:
    show:
      mediaquery: "(pointer: coarse)"
```

A card can also depend on whether the sidebar is shown:

```yaml
- type: entities
  title: Show only when sidebar is hidden
  view_layout:
    show:
      sidebar: hidden
- type: entities
  title: Show only when sidebar is visible
  view_layout:
    show:
      sidebar: shown
```

## Layout-break card

Layout card adds a special card called `layout-break` which can be used to change how some layouts work.

```yaml
type: custom:layout-break
```

## Gap-card

Layout card includes `gap-card` which can be used to insert empty space in any layout:

```yaml
type: custom:gap-card
height: <height (optional)>
size: <size (optional)>
```

`height` is the height of the gap in pixels (default: 50)

`size` is the height of the card the layout engine will see in height units (default: pixel height / 50)

## Use with entity filters

Layout card can be used with cards that populate an `entities:` list, like [Entity Filter](https://www.home-assistant.io/lovelace/entity-filter/) or [auto-entities](https://github.com/thomasloven/lovelace-auto-entities).

If no card type is explicitly specified for the entries, the [Entity](https://www.home-assistant.io/lovelace/entity/) card will be used.

Example:

```yaml
type: custom:auto-entities
filter:
  include:
    - domain: light
      options:
        type: light
    - domain: sensor
  exclude: []
card:
  type: custom:layout-card
  cards: []
  layout_type: masonry
```

![auto-entities](https://user-images.githubusercontent.com/1299821/111070882-019e0b00-84d4-11eb-8a00-86683d598c3e.png)
