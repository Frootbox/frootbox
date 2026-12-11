# Migration from Frootbox 1

Moves a website from Frootbox 1 to Frootbox 2. The tool reads the
database and the `files/` folder of the old installation and changes
nothing there. It is an extension for the development of a website and
never part of the standard bundle.

## Analyse

```bash
bin/frootbox fb1:analyze 'pdo-mysql://user:secret@localhost/old?charset=utf8mb4' \
    --files=/path/to/frootbox/files/site \
    --mapping=migration/frootbox1.yaml
```

The report lists the pages with their blocks and plugins, every block
type with the fields found in its stored content, plugins with their
layout and options, objects such as teasers, widgets inside texts,
navigations and redirects. Problems are listed at the end: files missing
on disk, widgets whose row is gone, redirects to pages that do not exist.
The command exits with 1 if there are any.

With `--mapping` it writes a first mapping file, never over an existing
one. Blocks and layouts of the same name in the Frootbox 2 project are
filled in; everything else stays `~` to be chosen.

A block is named by its template, since the template decides its
fields. A template of the website keeps the name of the block (`Text`).
A template of an extension that many websites shared, a vendor ending in
`Ext` or `Lib` such as `HerrUndFrauPixelExt`, adds the extension
(`HerrUndFrauPixelExt/BlocksLibrary/Text`). Where only the logic comes
from such an extension, the report says so ("project, logic of …").
Blocks for which the tool brings defaults (see below) appear in the
proposal as a comment only.

Frootbox 1 keeps texts and files by UID, e.g.
`Frootbox-Persistence-Content-Blocks-Repositories-Blocks:4:title`, so the
fields of a block are what is stored, not what the template declares.
Numbered fields count as one (`text-1`, `text-2` → `text-#`).

## Mapping

The mapping says what becomes of each thing in Frootbox 1. `false`
leaves it out; the report of the import lists it.

```yaml
languages: { de-DE: de }
domains: [www.example.com]          # links to these count as internal
layouts:
  Default: acme/theme/Content       # or { layout: …, area: main }
blocks:
  Text:                             # the type of the block in Frootbox 1
    block: acme/theme/Text
    fields:
      title: title                  # field of Frootbox 1: field of Frootbox 2
      title.supertitle: eyebrow     # a value of the headline
      text-#: columns.#.body        # numbered fields into a list
  Gallery: { block: acme/theme/Gallery, fields: { images: items.#.image } }  # each file an entry
    widgets: { Core/Images/Thumbnail: image }  # the first image widget in the text
  BreakerImage: false
  Quotes:                           # fixed values, also of one entry of a list
    block: frootbox/theme-base/Testimonials
    fields: { image-#: items.#.image, text-#: false }
    set: { items.1.quote: 'What she said', items.1.name: Jane Doe }
  HerrUndFrauPixelExt/BlocksLibrary/Text: { … }   # the template of a shared extension
plugins:
  Core/Navigation/Teaser@Index06: { block: acme/theme/Stage, fields: { items.1.background: image } }
  Core/ContactForms/FormTeaser@Index01: { block: frootbox/forms/Form, form: true }
  145: { block: frootbox/theme-base/VideoEmbed }  # one plugin by its ID, before the rule of its type
  7: { block: acme/theme/Stage, needs: items, fields: { 'files-{page}': items.#.image } }  # images by page
  Core/Navigation/SubNavigation@Index05: { block: acme/theme/Cards, fields: { title: title, children: items } }
  Core/FileManager/CopyrightFilesList@Index01: { block: frootbox/theme-base/ImageCredits }
  Core/HelpAndSupport/ContactPersons@Index01: { block: acme/theme/Team, fields: { persons: people } }
  Core/News/Archive@Index01: { plugin: frootbox/news/article }  # the page shows the plugin
  Acme/Rental/Unit@Index01:            # one plugin, two blocks: "then" adds blocks right after it
    block: acme/rental/Calendar
    options: { unit: '{config.unitId}' }
    then: [{ block: acme/rental/Prices, options: { unit: '{config.unitId}' } }]
  Frootbox\Persistence\Content\Elements\Grid@Index01:   # a grid of columns, e.g. "6-6"
    block: frootbox/theme-base/Section
    variant: Two
    areas: [first, second]          # the area of the block for each column, in order
items:
  Teaser: { fields: { title: title, text: text, link: { to: link, text: More } } }
  Contact: { fields: { title: name, position: role, phone: phone, email: email, image: image } }
  Page: { fields: { title: title, image: image, teaser-text: text, link: link } }  # pages below, see children
page:                               # fields of the page itself, as a block on top
  block: acme/theme/Banner
  area: head                        # optional: an area of its own instead of the top of main
  fields: { background: image }
  options:
    height: { value: '{config.variables.bannerStyle}', map: { big-header: large, small-header: small } }
navigations:
  BannerMain: main                  # a navigation of Frootbox 1: one of Frootbox 2
  BannerSub: { name: top, children: true }   # each page with the pages below it, as the old template showed them
  footer:                           # or the items of one of Frootbox 2, e.g. where
    - { type: target, target: '{page:2}' }   # Frootbox 1 showed the page tree
    - { type: pages, target: '{page:3}', depth: 1 }
pages: { 12: { title: My account }, 23: false }  # a new title by the ID in Frootbox 1, the address stays; false leaves a page out with those below
content: [1]                        # only these pages get their content so far
site:
  fields: { brand: Example, contact: { target: '{page:5}', text: Contact } }
media:                              # by the file name in Frootbox 1
  team.jpg: { alt: 'The team in front of the practice', copyright: 'Jane Doe' }
replace:                            # texts that changed since, e.g. a new address
  'Old Street 1': 'New Street 2'
  'tel:0123456': 'tel:0654321'
```

`{page:5}` is the new page of page 5 in Frootbox 1, `{config.x}` a value
in the configuration of the old block (or page), `{widget.x}` one of the
first image the block takes from its text, e.g. `{widget.align}` or
`{widget.width}` (of 12 columns). A widget without a file, e.g. a video,
gives only these values with `widgets: { Core/Video/Video: true }`, e.g.
`{widget.url}` as the address of a video block. `{ value: …, map: … }`
translates such a value; an option without a value is left out. Objects
give their title, their linked page, their `date` (e.g. `2025-06-21`) and plain values such as the
`position` of a contact person; the contact persons of a plugin are the
list `persons`, with `address` as street and town in two lines, those of one of its categories the list `category-<ID>`
with the position they have there. The categories of an image gallery with images are
its list `albums`, each with the title of the categories above it and
its own (e.g. `2025 – Rehkitze`) and its images in `images`. A plugin with `plugin:` makes its page show that plugin
of Frootbox 2 in its default space, after the content; with `block:` as
well, its texts also become that block. When `block:` names the block
of the plugin itself (one with `plugin: true`, e.g.
`frootbox/shop/Catalog`), it becomes the view of the plugin with its
fields and options instead of a block in the area. The layout of the page needs a
place for a plugin. Of several files in one field the import takes the one
Frootbox 1 shows. The objects of a plugin come in the order Frootbox 1 showed
them: links by the sorting of their plugin, articles and videos newest
first. A plugin marked "Inherited" in Frootbox 1 shows on its
page and every page below; `{page}` in the name of a field is the page
it shows on, e.g. `files-{page}` for a slider with images by page, and
a page without such a field of its own takes
the one of the nearest page above it, as Frootbox 1 did, and `needs`
leaves the block out where none has it. A plugin
without a heading of its own gets its title, as Frootbox 1 showed it.
`children` gives the public pages below the page as objects of type
`Page` with their title, link and fields such as `image` and
`teaser-text`, e.g. for a sub navigation. `each` names a list of the plugin whose every entry becomes a
block of its own, with the fields of the entry, e.g. `each: albums`
for one gallery per album. `except` lists pages of Frootbox 1 where a rule makes no block, e.g.
the start page that did not show an inherited slider. `then` lists further rules for
the same block or plugin, each a block right after the first, with the
same texts and configuration, e.g. a calendar and the prices of a holiday
apartment from one plugin of Frootbox 1. The plugins in the columns of a
grid go into the areas its rule names under `areas`, one per column in
order; without them they follow one after another where the grid was. A widget in the text fills a
list with all its files with `widgets: { Core/Images/Gallery:
images.#.image }`. Each value is converted by the type
of the target field: HTML becomes rich text, links to old pages and
aliases become links to the new pages, files become media. A button
set in place (`data-editable-link`) becomes a link to its page, address,
e-mail or phone number with its label as the text.
Under `media` the mapping fills in an alt text or a copyright that a file
lacks in Frootbox 1. To move a website page by page, `content` lists the
IDs of the pages that get their content; every other page comes with its
title and address only, so navigations, links and redirects already hold.

## Import

```bash
bin/frootbox fb1:import 'pdo-mysql://user:secret@localhost/old?charset=utf8mb4' \
    --files=/path/to/frootbox/files/site \
    --mapping=migration/mapping.yaml --out=migration/seed --publish
bin/frootbox seed migration/seed/site.yaml
```

The import writes no database. It writes a seed: `site.yaml` with the
steps (media, pages, content, forms, navigations, fields of the website,
redirects for every old address), the images in `media/` and `report.md`
with what a person should look at. The seed runs on an empty website, so
a project builds itself anew from the old database on every run, e.g. in
a script that backs up, installs and seeds. Without `--publish` all of it
stays a draft.

Hidden blocks, plugins and entries of navigations stay behind, as do
redirect pages: their address becomes a redirect to the target. A page
that Frootbox 1 showed only to editors (moderated) comes over but stays
a draft, also with `--publish`.

Each page takes over its description for search engines (the one of its
address wins, as in Frootbox 1, cut to 300 characters) and whether search
engines or the site search leave it out. Frootbox 2 has no title of its
own for search engines yet, so such a title goes into the report.

## Texts that changed since

`replace` changes parts of texts in every block, e.g. a new address or
phone number, also in links and rich text and in the titles and
descriptions of the pages for search engines. Only the named parts change,
each place keeps the rest. A rule of a block can have its own `replace`,
which comes first, e.g. to take a name out of one legal notice only:

```yaml
blocks:
  12: { block: acme/theme/Text, fields: { title: title, text: body }, replace: { 'Represented by:': '', 'Jane Doe': '' } }
replace:
  'Example oHG': "Example\nJohn Doe"
```

In rich text the lines of a paragraph without formatting count as one
text with `\n` between them, so an old text may span lines, e.g.
`"Old Street 1\n12345 Town"` changes the town only below that street.
`\n` in a new text becomes a line break; a line, paragraph
or list item that a change leaves empty goes away. A link whose address
is listed takes the new one, e.g. `'/old-path': '{page:4}'` for a path
Frootbox 1 never had as a page. A new text is not
changed again by another entry. The fields of the website under `site`
are written as they should be and are not changed.

## Defaults for shared extensions

Many websites of Frootbox 1 used the same blocks of a shared extension,
first of all `HerrUndFrauPixelExt/BlocksLibrary`. The tool brings rules
for them in `resources/defaults/<Vendor>/<Extension>.yaml`, in the format
of `blocks` in a mapping, pointing at blocks of the library in
`frootbox/theme-base`. A child theme gives them the look of the website
by overriding their views, so the mapping of a project only names what it
does differently.

A block finds its rule in this order: its ID, its key in the mapping of
the project, the defaults, and for the template of a shared extension
last its name alone, as older mappings name it. The defaults grow with
every website moved: a rule checked on a real website goes there.

## Source and issues

This package is developed in the [Frootbox monorepo](https://github.com/Frootbox/frootbox)
and mirrored here read-only. Questions, bugs and ideas go there, see the
[documentation](https://github.com/Frootbox/frootbox/tree/main/documentation).
