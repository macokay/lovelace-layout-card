# Layouts

[Back to the README](../README.md) · [Cards and card options](cards.md)

Layout-card adds four view layouts to Home Assistant.

- Masonry (`custom:masonry-layout`)
- Horizontal (`custom:horizontal-layout`)
- Vertical (`custom:vertical-layout`)
- Grid (`custom:grid-layout`)

The difference between the types of layout is described below.

Select one in the view's properties under **View type**, or in the dashboard configuration by setting `type` (and optionally `layout`):

```yaml
views:
  - title: Home
    type: custom:masonry-layout
    layout:
      width: 300
      max_cols: 10
    cards: ...
```

## Column layouts

Masonry, horizontal and vertical are column based and work similarly:

- A number of evenly sized columns is prepared based on available space, the `width` option and the `max_cols` option.
- The cards are placed into the columns one at a time in a method depending on the current layout.
- Any empty columns are removed.
- The remaining columns are placed centered on screen.

All column based layouts accept the following `layout` options:

| Option          | Values         | Description                                                                                                                                   | Default                                           |
| --------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `width`         | number         | Size in pixels of each column                                                                                                                 | 300                                               |
| `max_width`     | number         | Maximum width of a card                                                                                                                       | 1.5 \* `width` if specified <br> otherwise 500    |
| `max_cols`      | number         | Maximum number of columns to show                                                                                                             | 4 if sidebar is hidden <br> 3 if sidebar is shown |
| `rtl`           | `true`/`false` | Place columns in right-to-left order                                                                                                          | `false`                                           |
| `column_widths` | special        | A [`grid-template-columns`](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns) specification of column widths            | `none`                                            |
| `margin`        | string         | A CSS margin applied to the layout itself                                                                                                     | `0px 4px 0px 4px`                                 |
| `padding`       | string         | A CSS padding applied to the layout itself                                                                                                    | `4px 0px 4px 0px`                                 |
| `height`        | string         | A CSS height applied to the layout itself                                                                                                     | `auto`                                            |
| `card_margin`   | string         | CSS margin applied to each card in the layout                                                                                                 | `var(--masonry-view-card-margin, 4px 4px 8px)`    |
| `reflow`        | `true`/`false` | If `true` the layout will get reorganized when cards are hidden (e.g. with conditional or entity-filter cards). May cause performance issues. | `false`                                           |

> NOTE: Even if `column_widths` is specified, the number of columns displayed will only depend on the available space, `width` and `max_cols`. If you get weird results, consider the Grid Layout.

## Masonry layout

The masonry layout imitates the default layout of lovelace.

- Each card is assigned a height based on their contents. One height unit corresponds to roughly 50 pixels, but this may vary.
- When a card is placed in the layout, it is put in the first column which has a total height of less than `min_height` units. \
  Otherwise it is put in the shortest column.

![Masonry Layout](https://user-images.githubusercontent.com/1299821/111067510-f2639100-84c4-11eb-9ce1-b40cf1f13772.png)

The masonry layout accepts the following `layout` options (besides the ones mentioned above):

| Option       | Values | Description                                                                       | Default |
| ------------ | ------ | --------------------------------------------------------------------------------- | ------- |
| `min_height` | number | Minimum number of card height units in a column before the next one is considered | 5       |

## Horizontal layout

The horizontal layout will add each card to the next column, looping back to the first one when necessary:

![Horizontal Layout](https://user-images.githubusercontent.com/1299821/111067632-7453ba00-84c5-11eb-942c-88dab6d1f19b.png)

A `layout-break` card will cause the next card to be placed in the first column.

The horizontal layout accepts the following **card** `view_layout` options:

| Option   | Values | Description                                                                           | Default |
| -------- | ------ | ------------------------------------------------------------------------------------- | ------- |
| `column` | number | Which column to place the card in. Following cards will be placed in the next column. |         |

## Vertical layout

The vertical layout will add each card to the same column as the previous one.

![Vertical Layout](https://user-images.githubusercontent.com/1299821/111067990-17f19a00-84c7-11eb-905a-2c687e85e972.png)

A `layout-break` card will cause the next card to be placed in the next column.

The vertical layout accepts the following **card** `view_layout` options:

| Option   | Values | Description                                                                           | Default |
| -------- | ------ | ------------------------------------------------------------------------------------- | ------- |
| `column` | number | Which column to place the card in. Following cards will be placed in the same column. |         |

## Grid layout

The grid layout will give you full control of your cards by leveraging [CSS Grid](https://css-tricks.com/snippets/css/complete-guide-grid/).

The grid layout accepts any option starting with `grid-` that works for a Grid Container as well as `grid`, `place-items` and `place-content`.
The layout options `margin`, `padding`, `height` and `card_margin` also apply as for column based layouts. `card_margin` can not be set inside `mediaquery`.

Furthermore, the special option `mediaquery` can be used to set grid options depending on currently matched [@media rules](https://www.w3schools.com/cssref/css3_pr_mediaquery.asp). This helps immensely in creating fully responsive layouts. \
Please see the example code accompanying the screen recording below. \
Note that only the first matching rule will be applied.

For the card `view_layout` options, the grid layout accepts any css grid property starting with `grid-` that works for a Grid Item as well as `place-self`.

For all the `grid-` options, see the guide linked above.

![Grid Layout](https://user-images.githubusercontent.com/1299821/111082577-4d1edc00-8509-11eb-80d1-2ecbdea7a085.gif)

<details>
<summary>Yaml code</summary>

Configuration for view:

```yaml
title: Grid layout
type: custom:grid-layout
layout:
  grid-template-columns: auto 30px 25%
  grid-template-rows: auto
  grid-template-areas: |
    "header header header"
    "main . sidebar"
    "footer footer footer"
  mediaquery:
    "(max-width: 600px)":
      grid-template-columns: 100%
      grid-template-areas: |
        "header"
        "sidebar"
        "main"
        "footer"
    "(max-width: 800px)":
      grid-template-columns: 50% 50%
      grid-template-areas: |
        "header sidebar"
        "main main"
        "footer footer"
cards:
  - type: entities
    entities:
      - entity: light.bed_light
    title: "1"
    show_header_toggle: false
    view_layout:
      grid-area: header
  - type: entities
    entities:
      - entity: light.bed_light
    title: "2"
    show_header_toggle: false
    view_layout:
      grid-area: footer
  - type: entities
    entities:
      - entity: light.bed_light
    title: "3"
    show_header_toggle: false
    view_layout:
      grid-area: sidebar
  - type: entities
    entities:
      - light.bed_light
      - light.ceiling_lights
      - light.kitchen_lights
    title: "4"
    show_header_toggle: false
    view_layout:
      grid-area: main
```

</details>

## Badges and view header

Layout-card views show the view's `badges` and `header`, the same way the built-in sections view does. Both can be edited from the dashboard editor: badges can be added, moved and edited, and the header card can be edited in place.

```yaml
type: custom:masonry-layout
badges:
  - type: entity
    entity: input_select.home_mode
    name: Home mode
header:
  card:
    type: markdown
    content: "# Hello {{ user }}"
  layout: start
  badges_position: bottom
cards:
  ...
```

The header uses Home Assistant's own view header, which is loaded together with the sections view. On a dashboard without a sections view, the badges are shown on their own until the header has loaded, which normally takes a moment on the first page load.
