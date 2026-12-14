# Themes

A theme is an extension with `theme:` in its `frootbox.yaml`. It brings
layouts, partials, blocks, assets, design tokens and the fields of the
website. A website uses one theme, set in `config/app.yaml`:

```yaml
theme: acme/site
```

## The parent chain

A theme names its parent. The base theme `frootbox/theme-base` brings
the structure every website needs: layouts, header and footer, the
navigation, about thirty blocks, accessible markup, fonts and a scale of
sizes and spaces. A child theme changes only what its design needs:

- **Tokens** change colours, fonts, rounding and spacing.
- **A file with the same path** as one of the parent (`partials/`,
  `layouts/`, `blocks/`, `assets/`, `views/`) replaces it.
- **Overrides** add or replace variants of blocks of other packages:
  `overrides/<vendor>/<package>/blocks/<Name>/views/<Variant>.twig`,
  and partials of a module in `overrides/<vendor>/<package>/partials/`.
- **Blocks of its own** go to `blocks/`.

Chains can be longer: an agency theme over the base theme, a website
theme over the agency theme.

Themes hold no tables, migrations or actions. Logic belongs in a module.

## Tokens

```yaml
theme:
  parent: frootbox/theme-base
  tokens:
    color:
      primary: '#8a4b2a'
      primary-contrast: '#ffffff'
    font:
      heading: serif
    radius: 14px
```

Every token becomes a CSS custom property: `color.primary` is
`var(--color-primary)`. The parent defines the tokens with a type and a
label; those an admin can change in the edit mode without code. A child
sets values with the short form.

### Scales

Some tokens come in steps `s`, `m`, `l` and `xl`, such as `thumb-s` to
`thumb-xl` of the base theme (8 to 24 rem): the width of images in a
row or a grid. A view option with `scale: thumb` offers the steps to
editors, "Small" to "Extra large", and the core writes a class per
step, `.thumb-l{--thumb:var(--thumb-l)}`, so the CSS of a block works
with `var(--thumb)`. `sizes` of an image field may name `var(--thumb)`
too; the core puts the chosen step and the value of the token in before
the browser sees it. A child theme sets the steps once and every block
with the option follows:

```yaml
theme:
  tokens:
    thumb-s: 9rem
    thumb-l: 20rem
```

## Fields of the website

Content that is the same on every page, like the name, the address or
the opening hours, is a field of the website, never fixed in a template:

```yaml
theme:
  fields:
    hours: { type: text, label: Opening hours, multiline: true, optional: true }
```

```twig
<p>{{ site_field('hours') }}</p>
```

`site_field()` prints the field so editors can change it right there,
`site_value()` gives the stored value, e.g. to leave out what nobody
filled in. Links that appear in several places, like the profiles in
social networks, are best one field each, so the editor sees the name of
the network and every place follows:

```yaml
theme:
  fields:
    instagram: { type: link, label: Instagram, optional: true }
```

```twig
{% if site_value('instagram') %}
  <a href="{{ url(site_value('instagram')) }}">Instagram</a>
{% endif %}
```

The fields of the parent stay, a child adds its own, replaces one of the
same name or drops one with `false` (`profiles: false`).

## Navigations

A theme declares its navigations and writes their markup itself.
`navigation()` gives the items in the language of the visitor, and
`navigation_attributes()` on the element around them lets editors change
them right there on the website. Without it, they can still reach the
navigation under "More" in the editor bar.

```yaml
theme:
  navigations:
    main: { title: Main navigation, depth: 2, options: { button: { type: boolean, label: As a button } } }
```

```twig
<nav aria-label="{{ t('Main navigation') }}"{{ navigation_attributes('main')|attributes }}>
  {% for item in navigation('main') %}<a href="{{ item.url }}">{{ item.label }}</a>{% endfor %}
</nav>
```

## Text sizes

Editors may give a paragraph of rich text one of the sizes the theme
names. They choose it under "Text style" in the toolbar, next to the
headings. Only the name is stored, so the look stays with the theme.

```yaml
theme:
  text-sizes:
    small: { label: Small, size: size-s }
    lead: { label: Introduction, size: size-xl, leading: leading-heading }
    x-large: false   # drops a size of the parent
```

`size` and the optional `leading` (line height) are names of tokens,
which become `var(--size-s)`, or CSS values. `normal` is taken: it is
text without a size of its own. A child replaces a size of the same name
or drops it with `false`. The core turns each size into a class,
`<p class="text-size-lead">`, in the `theme` layer: it wins over the
rules of blocks, and the CSS of a theme may still adjust it.

## Preview by screen size

Editors see the page as wide as a tablet or a phone from the editor bar,
in a real window of that width, so media queries and `vw` units behave
as they do for visitors. The widths come from the theme, in pixels from
240 to 2000; without them the core takes 820 and 390. A child theme
replaces a width of its parent.

```yaml
theme:
  preview:
    tablet: 1024
    phone: 360
```

A block limits the sizes of a rich text field with `sizes: [lead]` or
turns them off with `sizes: false`.

A plain `text` field offers sizes only when its block says so, with
`sizes: true` or a list of names. Editors pick one under "Text size" on
the tab of the field; it holds for the whole field. The value stays a
string, the size is stored next to it under `sizes` of the block, e.g.
`{"intro": "large", "items/k3f9x2ab/text": "small"}` with entries by
id. A field alone in its element gives that element the class,
`<p class="intro text-size-large">`; next to other content the text
goes into `<span class="text-size-large">`.

```twig
{# fields: intro: { type: text, sizes: true } #}
<p class="cards__intro">{{ field('intro') }}</p>
```

## Anchors for headings

Every heading in rich text gets an id made from its text, like a jump
mark: "Über uns" becomes `ueber-uns`. The ids are unique on the page,
together with the jump marks. `anchors()` reads them back from a
rendered text, for a table of contents beside an article:

```twig
<nav aria-label="{{ t('On this page') }}">
  {% for heading in anchors(article.text)|filter(heading => heading.level == 2) %}
    <a href="#{{ heading.id }}">{{ heading.label }}</a>
  {% endfor %}
</nav>
```

Each entry has `id`, `label` and `level`, the level in the HTML. Ids a
theme writes into its own templates are not known to the core; choose
them so they do not meet a heading.

## The icon

One square PNG, best 512 pixels, in the `assets` folder of the theme is
enough for the favicon:

```yaml
theme:
  icon: assets/icon.png
```

The core makes `/favicon.ico` (16, 32 and 48 pixels),
`/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png` and
`/manifest.webmanifest` from it, caches them in `var/cache/icon/` and
puts the tags into the head of every page. The icon for Apple devices
gets the background colour of the theme, since they show transparency
black. A child's icon replaces the parent's. Without an icon there are
no tags and these addresses answer 404.

## CSS

Write plain modern CSS: custom properties, container queries, logical
properties. No `@layer` and no `@import`: the core puts each file into a
cascade layer by where it comes from, in the order `reset, tokens, base,
layouts, blocks, theme, project`. The stylesheet of a theme wins over
the styles of blocks without higher specificity, whatever the order of
loading. No build step.

## The design page

`/_design` shows every block the theme offers in each variant with its
examples, the tokens, the plain elements and rich text, in the frame of
the website. Use it to check a design, and to show it to the client with
a preview link.

See [A website from a design](../tutorials/website-from-a-design.md).
