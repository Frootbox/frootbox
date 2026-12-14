# Changelog

All packages of Frootbox share one version. This file lists what changed
in each of them, after [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Frootbox follows [Semantic Versioning](https://semver.org/): in `0.x` a new
second digit (`0.1` to `0.2`) may break, a new third digit only fixes and
adds. Every version that breaks something has an **Upgrade** section with
the steps.

What counts as the contract: names, input, output and rights of actions
and queries (and with them the REST API), the schema of blocks and
layouts, field types, Twig functions and partials of themes, theme
tokens, extension points of the registry, events, attributes and
interfaces an extension implements, console commands, configuration keys,
`.env` variables, and the layout of a project and an extension.
Migrations always run forward. Classes marked `@internal` and the
backend's own templates, styles and scripts are not part of it.

## [Unreleased]

### Fixed

- Core: A size of an image whose original file is missing is the grey
  error image in that size, still with 404, instead of a broken image.
- Core: Uploading the same file again restores a missing original, so
  pasting or dropping the image onto its field shows it again.
- Core: The `sizes` a view gives its image fields held in the editing
  mode too; the translation of the labels dropped them.

### Added

- Core: The name of the website per language (`name` of a language in
  `config/app.yaml`, else `app.name`) for the title of pages, error
  pages, feeds, job postings, `llms.txt` and the SEO check.
- Theme Base, Forms, Shop: Dutch texts for visitors, informal and formal
  (`nl.yaml`, `nl.formal.yaml`), so a website in Dutch shows no English
  in the banner, the forms and the shop.
- Backend: Writing with the AI in the editing mode. **Write with AI** on
  the label of a headline, text or rich text of a page opens a dialog
  with the text so far, rephrase, shorten, expand, correct, a
  translation from another language of the page and an own instruction;
  the suggestion stands beside the text with Apply, Again and Discard,
  and applying saves like an own input. The image dialog suggests the
  alternative text of the place, the panel Page the title and
  description for search engines. All of it shows only when `ai.status`
  says the AI is there for the person.
- Backend: The assistant. **Assistant** in the sidebar opens a chat
  with the AI that answers from the help, finds content and makes
  changes with the rights of the person: every step stands in the chat,
  a change with Undo, and actions that publish, delete or touch users,
  roles, settings or extensions wait for Run or Decline. The
  conversation stays across screens in the tab.
- Core: `ai.chat`, one round of the assistant: it sends the
  conversation to the model and returns its answer and the tools to
  run, which the client runs as actions and queries of their own. The
  query `action.find` finds actions and queries by words with their
  input schema, also for MCP clients. The actions of the AI run
  without a database transaction, so none holds the database while the
  model thinks.
- Core: The `text` of a suggestion of `ai.field-write` for a rich text
  is the HTML of the checked document, no longer the answer of the
  model.
- Core: Templates include partials of an extension by the name of its
  package, `{% include '@acme/specials/card.twig' %}` from
  `partials/card.twig`, so the views of a block share markup. A theme
  overrides them in `overrides/<vendor>/<package>/partials/`.
- Forms: The block Form has the variant "Text beside the form" with a
  preview: a text of the block in a second column, at the end, below
  the form on narrow room. Both variants share the form from the
  partial `@frootbox/forms/form.twig`. The form no longer keeps a fixed
  width of 40rem but takes the width of its column.
- Core: The field type `image` takes `crop: {x, y, width, height}` as
  shares of the original: only this part is shown at this place, the
  medium stays whole. The part is in the signed address of each size
  (`-c<x>_<y>_<width>_<height>`), counts like a smaller image for widths,
  `ratio` and the focus point, and comes along for the share image of
  SEO. SVG is always shown whole.
- Backend: "Crop" in the image dialog and at the label of an image field
  shows the image large with a frame to drag, resize or draw anew, also
  with the keyboard; a field with a ratio keeps the frame in it. "Whole
  image" takes the part away.
- Rich Text: Paragraphs and headings take an alignment `align` (`start`,
  `center`, `end`), given as an inline `text-align`.
- Backend: The toolbar of rich text aligns paragraphs and headings left,
  centered or right; pressed again, they follow the design.
- Theme Base: The gallery has a variant "Images at the end": the heading
  and text at the start, the images in a column beside them, with the
  same large view. The text of the gallery is now labelled "Text".

- Core: The field type `video` has a setting `silent`: the video is a
  moving picture instead of a player, it starts by itself without
  sound, repeats and has no controls, for a clip beside a text or
  behind a stage. The block should pause it for people who ask for
  less motion.
- Theme Base: The image slider has an option "Navigation": arrows below
  the images as before, or dots on the lower edge of the image, one per
  image, in place of the arrows. `carousel.js` works without the arrow
  buttons.
- Theme Base: The image slider has an option "Change of image": slide
  to the side as before, or crossfade. `<base-carousel data-fade>` lays
  the slides on top of each other, marks the current one with
  `data-current`, makes the others inert and steps on a swipe or an
  arrow key; without the script the row still scrolls.
- Core, Backend: An image field without an image shows a placeholder
  in the editing mode, a grey picture in the size the place recommends
  with a hint. Files dropped on an image, video or file field are
  uploaded and become its medium; several photos dropped on one picture
  of a gallery become entries of their own.
- Backend: An image pasted from the clipboard, e.g. a screenshot, goes
  onto the image, video or file field with the focus or under the
  mouse, as a dropped one does, and is uploaded and chosen in the open
  media dialog. The hint on the placeholder names pasting.
- Backend: A menu "More" next to "New page" with "Print a checklist of
  the sitemap": every page as a line to tick off, with address and
  status, on paper or as a PDF. New building block `ui.dropdown()`
  (`<fb-dropdown>`).
- Core: A view option with `scale: thumb` offers the steps of a scale
  of tokens of the theme (`thumb-s` to `thumb-xl`) as "Small" to
  "Extra large" without choices of its own. The core writes a class
  per step, `.thumb-l{--thumb:var(--thumb-l)}`, so a block sets
  `thumb-{{ options.size }}` on its root and its CSS works with
  `var(--thumb)`. `sizes` of an image field may name `var(--thumb)` or
  any token; the core puts the chosen step and the values of the
  tokens in before the browser sees it, also for the recommended size
  and in `block.list`. `OptionSummary` carries `scale`.
- Theme Base: The tokens `thumb-s`, `thumb-m`, `thumb-l` and `thumb-xl`
  (8, 12, 18 and 24 rem) for the width of images in a row or a grid.
  The gallery and the logos offer "Size of the images" and "Size of the
  logos"; their grid, height and `sizes` follow the chosen step. A
  child theme changes the sizes of a website with the tokens.
- Core: An image field recommends the size an image should have, so an
  agency prepares it to fit and nothing is left to cut: the ratio from
  `ratio` and the width from `sizes` at a viewport of 1440 CSS pixels
  with a pixel density of 2, or the new setting `minWidth`; a field
  with none of the three gets no recommendation. The field
  carries it as `data-fb-image` in the editing mode, `block.list`,
  `site.show` and `object.fields` as `recommended`.
- Backend: The image dialog shows the recommended size under the
  preview and says whether the chosen image fits, is cut to the ratio
  or is smaller than recommended. The forms of the backend show the
  recommendation under the image field.
- Core: A `headline` field with `parts: [eyebrow, subline]` offers a
  line above and a line below the heading. The value is then
  `{text, eyebrow, subline}` with empty parts left out, or still a
  string when only the heading is filled. `heading()` gives the three as
  `<hgroup class="heading-group">`, `field('title', 'eyebrow')` one part
  for own markup, `HeadlineType::text()` the heading from either form.
- Backend: The eyebrow and subline of a heading are edited on the
  website like the heading itself, and in the panel of the block and the
  forms of the backend with an input each.
- Theme Base: "Text with heading" and the widget "Heading" offer an
  eyebrow and a subline; `.heading-group` styles them once for every
  block.
- Core: `page.hide-block` hides a block from the website or shows it
  again. A hidden block carries `"hidden": true` in the content and
  keeps everything inside it; visitors, the search and the jump marks
  do not get it, editors see it dimmed with `data-fb-hidden`.
- Backend: An eye among the buttons of a block hides it from the
  website or shows it again; the label and the page structure say
  "hidden".
- Core: A field with `refresh: true` in the schema rebuilds the page
  once it is saved and left on the website, for a headline or plain text
  other parts of the block depend on, e.g. the address of a video that
  shows once it is entered.
- Core: A plugin that implements `Plugin\Editable` is edited at its
  block on the website: `editing()` names the button for a new object
  and the screens of the backend with the forms, `entries()` lists the
  objects of a space. The actions follow the convention
  `<type>.create`, `.publish`, `.unpublish`, `.discard` and `.delete`.
- Backend: At the block of such a plugin a button creates a new object,
  the settings of the block get a tab with its entries and what one may
  do with them. The forms of the backend open in a dialog on the page;
  a screen in a frame leaves out its sidebar, and every form it saves
  tells the editor bar, which swaps the page for the new state when the
  dialog closes, without loading it.
- Jobs: Editors create, change, publish and delete jobs at the block.
  While editing, the list shows drafts with a badge, the page of a job
  shows its draft, and "Publish" in the editor bar publishes them with
  the page.
- News: Editors create, change, publish and delete articles at the
  block as well. While editing, the list shows drafts with a badge and
  without a link until the article is published, the filters and pages
  count them, the page of an article shows its draft, and "Publish" in
  the editor bar publishes them with the page.

- Backend: The settings of a block on the website have the tabs "Block
  content" (fields, lists) and "Styling" (variant, options); a block with
  only one of them keeps a single view. The panel "Page structure" under
  "More" shows the areas and blocks of the page as a tree: a click goes
  to the block, Enter on an area inserts a block there, Alt with the
  arrow keys moves a block up, down, into the block above and out of its
  block, so every place is reachable without a mouse.
- Backend: Blocks on the website are dragged with the pointer: by the
  handle among the buttons of a block or by its row in "Page structure"
  to a line between blocks or into an empty area, with the page or the
  panel scrolling near its edge. The panel "Blocks" under "More" lists
  every block that fits on the page with groups, search and previews; a
  card dragged onto the page adds the block there, Enter or a click adds
  it below the chosen block.
- Backend: "Preview" under "More" in the editor bar shows the page as
  wide as a tablet or a phone in a frame of that width with a bar of its
  own, so editing there goes as usual; the widths come from the theme
  (`theme: preview:`), by default 820 and 390 pixels. The help page
  "Coming from a page builder" maps the terms of page builders to the
  blocks, panels and preview of the editor bar.
- Core: A theme sizes the preview with `theme: preview: { tablet, phone }`.
- Core: `seed` runs on another installation with `--url`, over its REST
  API with a Bearer token (`--token`, `FROOTBOX_API_TOKEN`, or asked
  for): actions, queries and `upload` steps as the API takes them, the
  results the same as locally. There is no transaction over HTTP, so
  when a step fails the actions before it are undone with `action.undo`
  and whatever stays is named. New pages for a website that is
  maintained live arrive as drafts, to publish there, without a copy.
  The new query `page.find` gives the page at an address such as
  `/karriere`, published or a draft, so a seed can build below pages
  of another installation without knowing their ids.
- Shop: guests order without an account where the shop allows it
  (`Channel::$guestOrders`): the checkout asks for name, email and the
  billing address and passes them to the provider. A product may be a
  voucher whose value the customer chooses, from tiers or freely; the
  value is part of the line of the cart. Online payment: a payment
  method marked `online` sends the customer to its provider right after
  the order and takes them back at `/_shop/payment/<method>`, where the
  new action `frootbox/shop/payment.complete` finishes the payment;
  methods paid later show their instructions. Providers implement
  `payment()` and `completePayment()` and take a nullable token in
  `quote()` and `placeOrder()`.
- Core: the field type `html` for raw HTML shown as entered, e.g. a
  privacy policy from a generator or an embed code. Changing it needs
  the new permission `html.edit`, checked against the state before
  for every action that writes a page; the interface
  `Field\Restricted` gives a field type of your own the same. The
  editor bar opens such a field in a dialog with a text area. The base
  theme gets the block **HTML** under Structure.
- SEO: the company behind a website as structured data on the start page, from the new settings "Company": type of schema.org, address, phone, opening hours or the service area, coordinates, logo and profiles.
- Migrate Frootbox 1: `needs` of a rule also checks an option, so a
  block in `then` can depend on a widget in the text, e.g. a video at
  YouTube; `children: true` on a navigation gives each page the pages
  below it; an address listed under `replace` also changes links;
  entries of type `Telephone` become phone entries; entries of another
  language stay out.
- Theme Base: the room between the blocks of a page is one `row-gap` of
  `--space` on `.base-page`, half of it at the top and the bottom; no
  block pads itself for its neighbours any more, full-width blocks sit
  against one another, `base-flush` sits a block against the one before.
  A child theme changes the room only with the token `space`.
- Theme Base: every rich text gets its rhythm from `base.css`: room between
  paragraphs, lists, quotes and tables and around headings in the text,
  at zero specificity, so a block of any theme needs nothing for it. A
  heading of rank 1 in rich text is `size-xl` now, one step below the
  heading of its block.
- Theme Base: the gallery takes a text above the images and shows them,
  on request, whole instead of as square tiles (option "Shape of the
  images").
- Theme Base: the heading of "Image with text" is optional; a block that
  only adds an image and a text below a heading no longer insists on one.
- Theme Base: "Image with text" no longer cuts the image to 3:2; it takes
  the width of its column and keeps the proportions of the image.
- Theme Base: the logos arrange in a row (as before) or in a grid of
  three to six fixed columns, chosen by the options "Arrangement" and
  "Columns of the grid"; on a narrow screen half as many columns.
- Theme Base: the image band takes an optional link, e.g. to a catalogue;
  the whole image is the link. Migrate Frootbox 1: a mapping reads the
  link set at an image in Frootbox 1 as `image.link`.
- Theme Base: the slider takes up to 30 images. A view may add dots for
  the slides (`[data-carousel-dots]`), one button per slide.
- Core: themes name text sizes under `text-sizes`, with values from
  their tokens; editors give a paragraph of rich text one of them under
  **Text style** in the toolbar. The field type `richtext` limits them
  with `sizes`, the rich text package stores the name at the paragraph.
- Core: plain text fields with `sizes` take a text size for the whole
  field, chosen under **Text size** on the tab of the field and set with
  the action `page.size-field`; the value stays a string. Every
  introduction of the base theme offers them: Cards, Text columns,
  Features, Steps, Pricing, the page header and the layout Page.
- Core: every heading in rich text gets an id from its text, unique on
  the page together with the jump marks, so a page can link to its
  chapters. The Twig function `anchors()` reads them back from a
  rendered text, e.g. for a table of contents beside an article; the
  heading of the rich text package takes a function for the id.
- Core: the query `page.changes` shows what publishing a page would
  change, the published page compared with its draft by language, block
  and field.
- Backend: **View changes** on the dashboard and in the details of a page
  shows the changes waiting to be published, with the text online now
  and the one from the draft.
- Theme Base: the layout Content for subpages built only of blocks, with
  a place for a module; a new page starts with a page header. The page
  header can show the breadcrumbs (on by default).
- Core: an area of a layout may name `start` blocks, which `page.create`
  adds to a new page that brings no areas of its own.
- Backend: the details of a page in the Sitemap change its layout. A
  change to a layout with start blocks adds them, and `page.update` moves
  heading and introduction of the old layout into the page header.

- SEO: `/llms.txt` for language models, made from the published pages
  or written by hand under SEO → llms.txt (action
  `frootbox/seo/llms.update`, query `frootbox/seo/llms.show`).
- Core: `media:prune --unknown` removes at once the originals of media the
  website never had, e.g. from an earlier install in the same folder.
- Workbench: a build with the content leaves out the media the database of
  the website does not know.
- Core: the media library takes photos as HEIC, e.g. from an iPhone. With
  Imagick and libheif they become a JPEG on upload; without, the file
  stays as it is and every size shows an error image until the server can
  read it.
- Backend: the page Connection takes a code from the hub ("Connect
  with a code"), e.g. to continue an entry at a new address on webspace
  without a console.
- Core: a child theme drops a site field of its parent with `false`
  under `theme: fields:`, e.g. to give each social network a field of
  its own in place of the list of profiles. Stored values of a field the
  theme no longer has are left out when the site fields change, instead
  of blocking every change.
- Core, backend: an image can be marked as decoration only at its
  place (`"decorative": true`). It then always gets an empty alternative
  text, whatever the media library says. The image dialog of the editing
  mode and `ui.image` in the backend have "Decoration only".
  An SVG without an alternative text in the media library counts as
  decoration unless the place says `"decorative": false`.

- Core, backend: a link field may lead to a file of the media library,
  e.g. a price list as PDF: `{"media": "<id>", "text": …}` next to
  `target` and `url`. It always gives the current address of the file,
  also after the file was replaced, and makes the file public with the
  page. The link dialog of the editing mode has "Link to a file".

- Theme base: each card of the block Cards may have a symbol.

- Workbench: each project has a folder of its builds,
  `var/workbench/builds/<vendor>/<site>/`, with a folder per build named
  by its time and the fixed folder `latest/` for the diff; the state of
  the build from the backend lies there too. `BUILD` keeps the name with
  the project, `--since` also takes the time, and builds from before stay
  usable.

- Workbench: a build leaves out `design/`, the folder for the files of a
  design a website is built from (PDF, InDesign, images).

- Core: a mail sent right away with the `Mailer` can carry files
  (`Mail\Attachment` in `Message::$attachments`), over SMTP, `mail()`
  and in the log; not through the queue.
- Core: `seed` takes several files and runs them as one seed, so a later
  file uses what an earlier one remembered with `as`, e.g. pages added to
  a takeover from Frootbox 1.

- Migrate Frootbox 1: `pages: { 23: false }` in the mapping leaves a page
  out with the pages below it, e.g. a draft that never went live.

- Migrate Frootbox 1: `replace` in the mapping changes texts that changed
  since, e.g. an address, in all blocks or in one, also in links and rich
  text, where an old text may span the lines of a paragraph, and in the
  titles and descriptions of the pages for search engines.

- Theme base: text in columns may go without columns, e.g. only a
  heading above an image.

- Migrate Frootbox 1: buttons set in place (`data-editable-link`) become
  links to their page, address, e-mail or phone number with their label;
  headlines hidden in Frootbox 1 are left out with all their parts.

- Theme base: the block Image band (`ImageBand`), a wide, low image across
  the screen or the width of the content in three heights, as websites
  moved from Frootbox 1 had built it themselves as "Breaker".

- Core: the head of a view may give image fields of the block its own
  `sizes` (`sizes: { image: 100vw, items.image: … }`), also in an
  override of a child theme; the schema and the other settings stay.

- Core: an extension redirects old addresses that differ only in their
  query (`QueryRedirect`, `QueryRedirectSource`), e.g. the product links
  of an old shop on the page of the catalog; asked for every GET with a
  query before the page cache, 301 only to paths of the website.

- Shop: descriptions of categories and products may come from the
  provider as plain text with line breaks or as HTML (`ProviderText`); the
  catalog shows the description of a category as rich text in full, the
  core keeps a plain text of up to 1000 characters.
- Shop: guests see prices when the shop shows them to everyone
  (`Channel::$pricesPublic`, `ShopProvider::prices()` with a `null`
  token), and prices show net or gross first as the channel says, with
  "incl. VAT" or "plus VAT". The catalog keeps the channel for five
  minutes and pages with prices for guests stay at most as long in the
  page cache. A provider's `prices()` now takes `?string $token`.

- Events: a provider of courses can ask fields of every attendee
  (`CourseDate::$attendeeFields`, answers in `Attendee::$fields`), and
  fields know more kinds (multi-line text, number, date, email, phone),
  a placeholder, a hint and a default. The booking form shows them for
  each attendee. `CourseDates` lists up to 100 dates.

- Events: the number of attendees on the booking form changes without
  losing the entries; the button belongs to the form and books nothing.

- Price lists: the new module `frootbox/price-lists` shows prices in the
  style of a menu. A list has sections with items, each with an optional
  number, a name, a description and one to four prices with a label such
  as "250 g", in every language. Drafts and versions as for every content,
  the block `frootbox/price-lists/PriceList`, the screen "Price lists" and
  the actions `frootbox/price-lists/list.*`. The demo of Bohnenglück shows
  the coffees with it.

- Workbench: `build --since <build> --force-with-content` puts the
  database and the media into the diff too, for a website that is
  maintained locally only. Uploaded, it replaces the content on the
  server. `--with-content` together with `--since` is refused now, since
  the diff never held the content.
- Events: further channels of a provider of courses. A provider may
  implement `ChannelSource` (`channels()`, `in()`); `CourseDates`,
  `NextCourseDates` and `CourseBooking` then get the option `channel`
  (choices from `frootbox/events/channel.choices`), and a date links
  to the booking page of the same channel. A restricted channel shows
  only on a page with a password; `course.list`, `date.list`,
  `date.show` and `booking.place` take it only with the signed
  `access` such a page hands out (bound to channel, page and the
  password, valid a day) or for a user with
  `frootbox/events/attendee.list`. Core: `BasePages::of()` takes a
  callback to match a block.
- Events: the names of who is booked. A provider may implement
  `AttendeeSource`; the query `frootbox/events/attendee.list` (not
  public) gives first and last name and time of booking for up to 50
  dates, and `CourseDates` shows them below each date with the option
  `attendees`, only on a page with a password.
- Core, Backend: a password for a page. `page.protect` (`id`,
  `password`, `branch`) and `page.unprotect` work right away, also
  before publishing; `page.enter` checks a visitor's password,
  throttled like the password of the website. Visitors without it get
  401 with a password field, those who entered it a cookie for 14 days.
  Signed-in users and preview links get in. Such a page never goes into
  the page cache, carries `noindex` and stays out of the sitemap and
  the site search (`PageOutline::protectedBy()`). `page.show` reports
  `protected` and `protectedSince`, the backend sets it under
  “Visibility”. Migrate Frootbox 1 takes over the password of a page.
- Core, Backend: options of blocks with any number of choices. A
  `choice` with `multiple: true` holds a list, by default empty; the
  settings of a block show checkboxes, and a choice with the value `''`
  such as “All” is ticked while nothing else is. Events: “Courses soon”
  (`NextCourseDates`) shows the ticked courses (`courses`, before
  `course`), none ticked means all.
- Core, Backend: settings can offer a test of the connection. A class
  named with `#[AsSettings(test: …)]` implements `ConnectionTest`; the
  action `settings.test` runs it with the stored values and answers with
  `ok` and a sentence, the card of the settings shows "Test the
  connection". `settings.list` says which settings are `testable`.
- Theme base: the block `TextColumns` ("Text in columns"): eyebrow,
  heading and introduction above formatted text in one to three columns,
  optionally an image and a link below; the columns stand side by side
  where each has room. It also goes into the columns of a section.
- Theme base: `TextWithHeading` has an optional `link` below the text,
  like the list blocks.
- Migrate Frootbox 1: `set` in a rule also fills a field of one entry of
  a list, e.g. `items.2.name`.
- Migrate Frootbox 1: a block is named by its template. The template of
  an extension many websites shared (vendor ending in `Ext` or `Lib`) gets
  the extension in front, e.g. `HerrUndFrauPixelExt/BlocksLibrary/Text`,
  so it no longer mixes with a block of the same name of the website; the
  report names logic that comes from elsewhere. The tool brings defaults
  for such blocks in `resources/defaults/<Vendor>/<Extension>.yaml`,
  pointing at blocks of the library in the base theme; a project's mapping
  only names what it does differently. Older mappings keep working by the
  name alone.
- Migrate Frootbox 1: grids. A rule under `plugins:` names the area for
  each column with `areas:`, the block of the grid takes the content of
  the columns. Links behind the mail escape of the Pixel-Fabrik base
  template become `mailto:` links.
- Events: the block `CourseDates` has the optional fields `subtitle`
  and `note`, dates have `shortDate` and `longDate` without the weekday.
- Events: courses with booking from a provider. A module such as
  `avaro/events` implements `CourseProvider` and registers a
  `CourseProviderEntry`; the setting `provider` picks one of several.
  The blocks `CourseDates` (a course with price per attendee, the least
  and most attendees and its coming dates with free seats),
  `NextCourseDates` (the next dates that can be booked) and
  `CourseBooking` (the form for `?date=`, posted to
  `POST /_events/booking`, without JavaScript) read the provider live;
  pages with free seats stay at most a minute in the page cache. New
  queries `frootbox/events/course.list`, `course.choices`,
  `date.list`, `date.show` and the action
  `frootbox/events/booking.place`, which checks everything the provider
  asks for at once and books only for a visitor in a browser.

- Core, Backend, Base theme: navigations on the website. The Twig
  function `navigation_attributes()` marks a navigation in the editing
  mode; its tab opens the panel "Navigation" in the editor bar, also
  under "More". Items move up and down, indent and outdent from the
  keyboard, a form adds and changes them with the options of the theme,
  and a language without items of its own gets a copy. Every change goes
  into the draft and swaps the page; "Publish" and "Discard" in the bar
  take the navigations along. The base theme marks its main and footer
  navigation.
- Core, Backend: the screen "Fields of the website" and their versions.
  `site.versions` lists the published versions and `site.restore`
  makes a draft from one, like the design. `site.show` tells the values
  each language has itself (`own`) and the settings of each field;
  `site.update` takes an empty value as none, so the first language
  shows. The screen shows the state, the values by language with
  publish and discard, and the versions to restore.

- Backend: the panel "Page" in the editor bar. Title, address and the
  texts for search engines of the page go into its draft through
  `page.update`; a new address loads the page there, errors stand at
  their fields. It opens the versions in other languages or adds one,
  and leaves the page out of searches. Errors of publishing in title or
  address open it. "More" ends with "Your account" and "Sign out"; on
  a phone "Page" is in "More".

- Backend: the focus point of an image on the website. The label of an
  image field has "Alternative text" and "Set the focus point", which
  open the image dialog there; the chosen image in the dialog takes the
  focus point by click or arrow keys and saves it to the medium (into
  its draft when it is public), then the page is swapped. Optional
  headlines, texts and rich texts get "Empty the field" at their label.

- Core, Backend: ids for the entries of lists. The core gives every
  entry an id of 8 characters on saving, e.g. `{"id": "k3f9x2ab", …}`,
  in lists of lists too; old content gets them with its next change.
  Paths of `page.update-field`, `page.add-list-entry`,
  `page.move-list-entry`, `page.remove-list-entry`, `site.update-field`
  and `ai.field-write` name an entry by position or by id
  (`slides/k3f9x2ab/title`); an entry removed meanwhile is refused. In
  edit mode every block carries `data-fb-entries`, and the editor bar
  sends ids, so a change meets its entry after another tab moved it.
  Templates get `item.id`. A field of an entry may no longer be named
  `id`.

- Core, Backend: everyone changes their own name with `account.update`
  and their email with `account.request-email-change {email, password}`
  under "Your account". After the current password, a link goes to the
  new address (24 hours, once) and a note to the old one; only
  `account.confirm-email-change` with that link changes it, on any device
  (page `<backend.path>/email/<token>`). A website that sends no such
  mails changes the email at once.

- Core, Backend: invitations by mail. `user.invite {id}` mails a person
  without a password a link to choose one, valid for 7 days, again too;
  `user.create` takes `invite: true`. The link leads to
  `<backend.path>/welcome/<token>`, where `account.accept-invitation`
  sets the password and the backend signs in. "New user" offers the
  invitation first when the website sends mails with links, and the page
  of a user without a password offers to send one. `user.show`,
  `account.show` and `user.create` tell `hasPassword`.

- Core: trusted proxies. `http.trusted_proxies` in `config/app.yaml` lists
  addresses or networks; only for requests from them the visitor comes
  from `X-Forwarded-For` and scheme and port from `X-Forwarded-Proto` and
  `X-Forwarded-Port`, so throttling, the log and `Secure` cookies work
  behind a load balancer. `Http\ClientAddress::of()` reads the address.

- Migrate Frootbox 1: a rule of the mapping can make several blocks of one
  block or plugin with `then`, each with the same texts and configuration.

- Core: a block can keep its page in the page cache for a limited time
  with `Delivery::cacheFor(seconds)`, e.g. for a calendar of bookings
  from another system. The shortest time of the blocks on a page counts.

- Core, Backend: the screen "PHP" under Administration shows how PHP is
  set up, like `phpinfo()`: versions, interface, ini files, OPcache, the
  most important settings and every extension with its settings, marked
  where they differ from the php.ini, with a search by name. It reads the
  new query `system.php-info` (superusers only), which leaves out
  environment variables and masks secrets in settings.

- Core, Shop: `bin/frootbox about` and the screen "Shop sync" name what
  writes the images (`Images::describe()`, e.g. "GD 2.3.3" or "Imagick
  (ImageMagick 7.1.1-43)"). The sync measures its steps: the screen
  shows the working time of the run going on or the last one, the
  seconds per product and the shares of the shop, loading images,
  preparing images and the rest.

- Backend: after arranging blocks, undo or replacing a file the editor
  bar swaps the content of the page instead of loading it again, so it
  no longer flashes or jumps. Scripts of blocks should be custom
  elements; others can listen to `frootbox:refresh` on `document`.
- Backend: the first block of an area offers **Insert a block at the
  top**. A list without entries holds its place in its block with
  "<list>: add an entry".
- Backend: the sitemap filters by status as well, alone or with the
  search.
- Core: the REST API answers an action that can be undone with
  `"entry"`, the id for `action.undo`, like the backend (also in
  OpenAPI).
- Backend: all icons now come from Lucide, under the names they had.
- Backend: an empty area in the edit mode names itself and says
  "Insert a block". Without a theme, **New page** explains where layouts
  come from instead of a form that cannot be sent.
- Backend: the editor keeps every change of a field in the browser until
  the server confirms it. After a dropped connection, an expired session
  or a crash, the status offers the changes again on the next load of
  the page, with **Save them now** and **Discard**. They expire after 7
  days.
- Core: `actions:prune` keeps of a new draft the paths it changed from
  the revision published before, so the history of a page still shows
  the first change after each publish once the changes are shortened.
  New service `Revision\Baseline`.

- Workbench: **Sign in** next to each project on the start page opens its
  backend as the superuser without a password, only on this computer,
  with a ticket that works once. New action
  `frootbox/workbench/account.sign-in`, only in the workbench.

- Core, Backend: the list of users shows "through the hub" at accounts
  the hub manages. New query `user.managed-list`.
- Shop: the checkout block also hands its view the link to the catalog
  (`catalog`), e.g. to continue shopping after the order.
- Shop: the screen "Shop sync" in the backend shows where the sync of
  the catalog stands: the one going on with its progress, what the last
  one changed, products without an image, images the shop did not hand
  out with the last reason, and a failed job of the queue. "Sync
  changes" and "Sync the whole catalog" run the sync step by step in
  the browser, without cron or queue, and can be stopped. New query
  `frootbox/shop/catalog.status`; a step waits for another one instead
  of running beside it.
- Backend: `<fb-form until="done">` sends its action again until that
  value of the result is true, with `again` for the input of the later
  steps and a stop button `data-fb-stop`.
- Core, Backend: a forgotten password by mail. The sign-in page links to
  `<backend.path>/password`, which mails a link through the queue
  (`account.request-password-reset`, the same answer for unknown
  addresses, at most three mails to an address and ten requests from one
  address within 15 minutes). The link works for 60 minutes and once; it
  sets the new password, ends all sessions, forgets failed sign-ins and
  signs in (`account.reset-password`, `account.password-reset-show`).
  It needs `app.url`, `APP_SECRET` and a way for mails.
- Core, Backend: signing in through OpenID Connect, with the hub as the
  first provider. The switch "Let people sign in through the hub" on the
  page Connection tells the hub the addresses of the website and the
  highest role it may give (`admin` unless chosen otherwise); the sign-in
  page then shows a button for it, the password stays. The hub creates,
  links and locks accounts on behalf of a person with that person's
  rights (`POST /.well-known/frootbox/access`, `user.grant-access`,
  `user.revoke-access`); a local account with the same email is never
  opened by signing in, its owner links it under Your account. Sessions
  through a provider end after 12 hours with a silent sign-in, the
  provider ends them at once over `POST /_oidc/{provider}/logout`. The
  client in `Auth\Oidc\` is general (PKCE, `private_key_jwt`, ID and
  logout tokens checked with `firebase/php-jwt`), links live in
  `user_identities`.
- Core: `system.end-sessions` and `php bin/frootbox sessions:end` end
  the sessions of all users and visitors, e.g. in a copy of a website;
  API tokens stay.
- Workbench: a build with content ends the sessions of users and
  visitors and leaves out the backup made while building.
- Core: sessions for visitors of the website. `Visitor\VisitorSession`
  keeps values per package, e.g. a cart, in the new table
  `visitor_sessions`. The cookie `fb_visitor` only comes with the first
  value; a session ends 30 days after the last request or with its last
  value, `regenerate()` gives it a new cookie. A visitor with a session
  gets pages without the page cache; requests with an access token have
  none.
- Core: a formal form of address for visitors, e.g. German "Sie". A
  package puts the texts that differ into
  `translations/<language>.formal.yaml`; the setting "Form of address"
  chooses the default of the website and `I18n\VisitorFormality` the one
  of a visitor, which `t()` follows. The shop addresses a signed-in
  customer as the shop provider says, for Avaro as set at the contact.
  The texts for visitors of the base theme (banner and privacy settings,
  error pages), forms, reCAPTCHA, search, people and jobs come formally
  as well.
- Core: the icon of the website. A theme names a square PNG with
  `theme: { icon: assets/icon.png }`; the core makes `/favicon.ico`,
  `/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png` and
  `/manifest.webmanifest` from it and puts the tags into the head of
  every page. The icon for Apple devices gets the background colour of
  the theme. A child's icon replaces the parent's.
- Core: functions of extensions for templates. An extension adds one
  with `$registry->add(TemplateFunction::class, new TemplateFunction('acme_cart', Cart::class, 'summary'))`;
  the name needs a prefix and never replaces one of the core.
- Shop: new module `frootbox/shop`, a neutral shop on the website for
  any shop provider. A provider implements `Provider\ShopProvider` and
  adds itself with `$registry->add(ShopProviderEntry::class, …)`. The
  catalog is mirrored into the tables `frootbox_shop_*` (products,
  categories of the core in the group `frootbox/shop/catalog`, images as
  public media in the folder "Shop"), with the action
  `frootbox/shop/catalog.sync`, every five minutes by the scheduler, on a
  webhook at `POST /_shop/webhook` and with `shop:sync --full`. Blocks
  "Product catalog" (a plugin with category and product pages), "Cart",
  "Checkout", "Sign-in to the shop" and "Customer account" work without
  JavaScript through forms at `POST /_shop/<form>`; prices, orders and
  invoices come live from the provider for the signed-in customer, the
  cart lives in the visitor session. Template functions `shop_customer()`
  and `shop_cart()`.
  The sync removes copies of images that no product uses any more. The
  sign-in has an optional text above the form, new passwords need at
  least ten characters. Orders and invoices have fixed states
  (`OrderStatus`, `InvoiceStatus`) that the provider maps to and the
  account shows translated, with dates in the time zone of the website.
  A product without an image shows a neutral placeholder in the catalog,
  on its page and in the cart. Tags of a product at the provider become
  tags of the core. The catalog searches with `?q=`, its option `tag`
  shows only products with that tag on the start page (fields `intro`
  and `productsTitle`), and every view gets `navigation`, `search` and
  `start` for a sidebar in the theme.
- Migrate: a rule under `plugins:` in the mapping of `fb1:import` takes
  `plugin: <type>`, and the page then shows that plugin of Frootbox 2 in
  its default space (`plugin.assign` after the content). Without
  `block:` the plugin becomes no block in the area. With `block:` naming
  the block of the plugin itself, its fields and options become the
  view of the plugin instead of a second block.
- Migrate: the mapping of `fb1:import` puts the block from the page
  itself into an area of its own with `page: { area: head }`, e.g. a
  banner that stays on the pages of a plugin's objects, and gives pages
  a new title by their ID in Frootbox 1 with `pages: { 12: { title: … } }`;
  the address stays.
- Migrate: `content: [1, 5]` in the mapping of `fb1:import` takes the
  content of these pages only, the others come without blocks, and a
  navigation can be a list of pages and entries of `navigation.update`
  (`navigations: { main: [1, {page: 2, children: …}] }`) instead of a
  menu element. Rules under `plugins:` can name one element by its ID,
  `widgets: { Core/Video/Video: true }` takes a widget without a file,
  and teasers link to aliases and other websites too.
- Migrate: a plugin of Frootbox 1 marked "Inherited" comes onto every
  page below too, `{page}` in the name of a field is the page it shows on
  (`files-{page}` for images by page), and `needs: items` leaves a block
  out where that field stays empty. `children` lists the pages below as
  objects of type `Page`, a gallery widget fills a list with all its
  images (`widgets: { Core/Images/Gallery: images.#.image }`), and a
  plugin without a heading of its own gets its title, as Frootbox 1
  showed it.
- Core: history and proof of changes. The log of actions keeps the token
  and the device of each run ("Safari · iPhone", or the name of an API
  token), every migration leaves an entry `system.migrate`, and
  migrations change content with `updateRow()` so it shows in the
  history. After the undo period `actions:prune` shortens changes instead
  of deleting them (only what changed, deleted rows whole) and the
  scheduler does so once an hour. New queries `page.history` (who changed
  which field of which block, with old and new value, filters by block,
  path and language) and `action.log` (the whole log with filters, for
  the permission `action.log`), and `Action\History` and
  `Action\RowDiff` for the history of objects of modules.
- Backend: the history of a page and the log. The details of a page show
  its latest changes, **Whole history** all of them with old and new
  text by language, the screen **Log** the whole log with filters for
  the permission `action.log`, and in the edit mode the clock at a block
  opens its history in the side panel. `page.history` names block and
  field and gives the values as plain text (`Page\ChangeLabels`).
- Core and Backend: the action `system.cache-clear` empties `var/cache`
  like `bin/frootbox cache:clear`, for superusers. The backend offers it
  under Extensions, for websites on webspace without a console.
- Core: an MCP server at `/api/mcp` for Claude, ChatGPT and other AI
  clients. Every action and query the user may run is a tool (`page.create`
  as `page_create`), with `readOnlyHint` for queries and `destructiveHint`
  for actions a person should confirm. Signs in with a Bearer token, runs
  on the channel `mcp` and names the entry for `action.undo` in each
  result. Protocol 2026-07-28 and older clients with `initialize`, without
  sessions, so it runs on ordinary web space.
- Core: `#[AsAction(confirm: …)]` and `Descriptor::$confirm`, whether a
  person confirms an action before an AI runs it; derived when not set.
- Core: an interface for the AI. Providers are modules that register a
  `Provider` with a `ProviderClient`; features ask the `Assistant` with a
  `Request` (text, images, tools, effort, prompt cache) and get a
  `Response`. Every request counts in the new table `ai_usage` with its
  tokens and costs in US dollars, written also when the action fails
  afterwards. The settings `frootbox/core.ai` choose the provider and a
  monthly limit; once it is reached the AI answers `409` until the next
  month. The right `ai.use` for features (admins have it), the queries
  `ai.status` and `ai.usage`, and the action `ai.test` for a very small
  request. `Ai\Tools` turns the actions a person may run into tools.
- Core: the prices of the AI come from `ai.prices` in `config/app.yaml`,
  then from the hub, then from the provider module. A website connected
  to frootbox.de asks the hub for the signed list of its provider after a
  run of the schedule, only when it used the AI since its last list and
  that list is older than a day. `ai.status` says where the prices come
  from, the screen **AI** shows it.
- Core: writing at a field with the AI. `ai.field-write` suggests a
  headline, text or rich text of a page (rephrase, shorten, expand,
  correct, translate from another language of the page, or an own
  instruction), `ai.alt-text` an alternative text from the image and
  `ai.page-snippet` a title and description for search engines. They
  save nothing; the actions of the fields take the suggestions.
  `Page\PageText` gives the plain text of a page.
- AI Anthropic: the new module `frootbox/ai-anthropic` brings Claude
  through the official SDK of Anthropic, with the API key in its settings
  or `ANTHROPIC_API_KEY` in `.env`, the models Opus 5.5 (standard),
  Sonnet 5.5 and Haiku 5.5, adaptive thinking, the server-side fallback
  for refused requests and errors of the API as messages for people.
- Backend: the screen **AI** under Administration, once a provider is
  installed, with provider, model, the costs of a month by day, feature,
  person and model, the limit and **Test the connection**. A `Screen`
  takes `needs:`, a type of the registry it is shown with.

- Reference: the block schema, every key of `block.yaml` and of the
  header of a view, with its value and where it may stand.
- Backend: the screen **Extensions** under Administration lists what is
  installed besides the core, read only: version, theme, the website's
  own packages, and the blocks, layouts, actions, queries, field types,
  settings and tables each one brings. For superusers, through the new
  query `system.extension-list`.
- Core: `ExtensionPackage::$version` from Composer; `bin/frootbox
  extensions` shows it.
- Documentation: the official modules with their packages, in
  `concepts/extensions.md`, the installation and `AGENTS.md` of the
  skeleton.

- Core: the query `system.component-usages` lists the blocks and
  layouts on pages, in drafts or published, with the pages and whether
  their extension is installed. **Extensions** in the backend shows on
  how many pages each extension is, and a section **Missing blocks and
  layouts** with their pages.

- Core: the query `system.migration-list` lists pending migrations with
  their package, and the action `system.migrate` runs them after a backup
  (409 if none can be made, `withoutBackup: true` to go on). Backend: a
  card **Database** under **Extensions** with the list and a button, and
  a notice on the dashboard for superusers.
- Core: `#[AsAction(transactional: false)]` for `system.*` actions that
  cannot be undone, e.g. to change the schema.
- Core: `bin/frootbox extension:check [target] [--json] [--strict]`
  checks a package folder or an installed package without touching the
  website: `composer.json`, `frootbox.yaml`, loading, the names of
  actions, queries, field types and tables, migrations on an empty
  database, its blocks and layouts, and the licenses of its
  dependencies. `--json` lists what it brings. Without a target it
  checks the packages in `extensions/`.
- Core: a catalog of the official modules in
  `resources/official-modules.json`, written by `composer reference`
  from their manifests. `system.extension-list` returns those not
  installed as `available` with their Composer command; **Extensions**
  in the backend lists them under **More official modules**.
- Core: `frootbox.yaml` takes `icon` and `screenshots` for the extension
  directory. `extension:check` reads what a package says about itself
  (title, description, README, keywords, homepage, support, authors,
  icon, screenshots, previews of its blocks) and checks the files: type,
  size, inside the package, a square icon. A missing icon is a hint.
  `--json` returns it as `listing`.
- Core: `bin/frootbox extension:catalog <folders…> --out <dir>
  [--release <version>]` writes `catalog.json` with the listing of each
  package that passes the check and copies its files next to it.
  `composer catalog` does so for the official modules in `var/catalog/`.
- Modules: every official module has an icon, a homepage and links for
  issues, source and documentation.
- Core: service accounts. `user.create` takes `kind: service` for a user
  without email and password who never signs in; the new action
  `user.create-token` (right `user.update`) gives such an account an API
  token that acts with its roles. People still create their own tokens
  with `account.create-token`, a service account cannot. `user.update`
  takes `email: null` for a service account, `actions:log` marks what a
  service account did, and the backend shows service accounts without
  email and password.
- Database: `->change()` on a column in `alterTable()` changes an
  existing column, e.g. `$table->string('email')->nullable()->change()`.
- Core: the query `status.show` returns the technical status of the
  website as a versioned document: versions of Frootbox, PHP, the
  database and each extension, the last run of cron, due and failed jobs,
  the last backup, free disk space, drafts, open comments and the last
  change, without personal data or contents. It has a permission of its
  own, so a role for a service account can grant just this, e.g. for
  monitoring.
- Core: the connection to the hub, frootbox.de ("frootbox.de Connect v1").
  Under **Connection** in Administration a superuser connects the website
  (`system.hub-connect`, then `system.hub-complete` with the code the
  browser brings back), turns the status on or off (`system.hub-switch`)
  and disconnects (`system.hub-disconnect`); `bin/frootbox hub:connect
  <code>` connects with a code from the account area, e.g. in automatic
  deployment. The website gets an Ed25519 key pair and signs every
  request; the hub reads the status with a service account that may only
  ask `status.show`, and the screen shows exactly what it sees. Nothing
  is sent before a superuser connects. The hub is Frootbox Hub at
  `https://hub.frootbox.de`; `hub.url` in `config/app.yaml` points to
  another hub, e.g. one running locally. A local website does
  not connect to the hub on the internet.
- Core: `StandardWebhooks` signs and verifies asymmetric webhooks
  (`v1a`, Ed25519) with `keyPair()`, `publicKey()`, `signContent()` and
  `verifyContent()`; `verify()` takes a list of public keys.
- Workbench: `build --with-content` leaves the connection to the hub
  and the key of the website out of the copy
  (`bin/frootbox hub:disconnect --local --forget-key`).
- Workbench: `build --since <build>` also makes a folder with only the
  files that changed since the build on the server, and a list of the
  ones that are gone, for a small upload by FTP. Each build names itself
  in a file `BUILD`. Database, media and caches are never part of a
  diff, also when the earlier build had them. With `--latest` the
  diff is always `<project>-latest/`, for a fixed folder in an FTP
  client.
- Core: the hub runs the schedule of a connected website without cron.
  It calls `POST /.well-known/frootbox/tick`, signed like the other
  callbacks; the website answers 202 at once and then runs what is due
  and the queue for up to 20 seconds, unless an own cron job runs.
  `status.show` reports such runs as `cron.lastTick`, apart from
  `cron.lastRun`.
- Workbench: every website in the workbench has a screen **Build**
  under Administration for superusers. It builds the website for upload
  in the background, with the diff since the build on the server in
  `<project>-latest/`, and shows the result. A button **Uploaded**
  notes the new build as the one on the server; until then every build
  compares with the same base. The actions
  `frootbox/workbench/build.start` and
  `frootbox/workbench/build.mark-uploaded` and the query
  `frootbox/workbench/build.show`, only in the workbench.

- Migrate: the mapping of `fb1:import` takes the page itself (`page:`,
  e.g. the header image and banner style as a block on top), translates
  values with `{ value: '{config.x}', map: { old: new } }`, reads the
  contact persons of a plugin as the list `persons` and plain values of
  objects such as `position` or `phone`. The images of a gallery go into
  a list one by one (`images: items.#.image`). Options read the image in
  a text with `{widget.align}` or `{widget.width}`.

### Changed

- Theme Base: The blocks Image, Gallery and Slider show only the caption
  under an image, no longer the copyright. A child theme that wants the
  copyright at the image prints `{{ field('image', 'copyright') }}` in its
  own view; the classes `base-*__copyright` keep their style.
- Core: a headline may be broken by hand. Shift+Enter on the website
  breaks it, Enter still ends it; the break is stored as a line break,
  output as `<br>` and read as a space in the search and the outline.
  The panel and the backend show a headline with a break as a text area.
- Theme Base: "Text with heading" can do without its heading (option
  Heading, on by default) and, in the variant Wide, lets its text run
  through up to three columns (option Columns).
- Theme Base: the page header runs edge to edge only with a background;
  without one it sits in the width of the content like other blocks.
- Collections: the block "Entries of a collection" shows as many entries
  as its view allows, up to 100; the default view keeps 12. A view of a
  theme may list e.g. all products of a category.
- Events: in the booking form of a course the first attendee starts with
  the names of the person who books, copied while typing until someone
  changes them there, with a hint above. The names of every attendee are
  required in the form now.

- Core: live, `var/cache` empties itself on the first request after new
  code, when the installed packages or the file `BUILD` change (every
  build of the workbench writes a new one). Compiled templates, the
  container and cached pages no longer outlive an upload; `cache:clear`
  keeps the marker and is only needed after copying single files by
  hand. The deploy guide of `workbench build` drops the step.

- Events: "Courses soon" shows the next published dates, also sold-out
  ones and ones not bookable online. Instead of the button such a date
  says why: sold out, booking opens soon, or booking by phone or in
  person (new for the state `offline`, also in "Course with dates").

- Core: messages of the content check and of field types are templates
  with placeholders, so the backend shows them translated, e.g. when
  publishing finds an option a variant does not have.
  `FieldType::validate()` may return a `Support\Message`.
- Core: `role.create` refuses the name `new`, the backend uses it for
  the form of a new role.
- Backend: after publishing only the footer, images or objects, the bar
  says "The changes are published." instead of naming the page. A field
  label that would cover the label of its block shows below the field.

- Shop: the sync copies the images of the shop at most 2000 pixels on
  the longer side instead of in the size the shop delivers, which saves
  a lot of space with many products. The new settings `shrinkImages`
  and `imageSize` of `frootbox/shop` turn this off or change the size.
  Run "Sync the whole catalog" once to bring the images copied before to
  the new size. `MediaEditor::create()`, `MediaEditor::replace()` and
  `Images::prepare()` of the core take a `maxEdge` for this.
- Shop: the checkout asks for consent only to the legal texts the
  provider requires; the others, e.g. the privacy policy, are a notice
  with a link and no longer go out with the order.
- Core: `status.show` tells how mails leave the server, as `mail` with
  `transport` (`smtp`, `native`, `log`, `null`, `memory`) and `source`
  (`environment`, `settings`, `default`), without server, account or
  sender. frootbox.de warns when mails go out without SMTP.
- Backend: the card **Email** in the settings warns when mails go out
  with `mail()` of PHP. Such mails often land in spam or are refused,
  and the website never learns of it.
- Core: routes whose first segment starts with a dot or an underscore,
  e.g. `/.well-known/frootbox/…` and `/_consent/proof`, count as routes
  like `/api`: they check access themselves and pass the password of the
  website.
- Core: `Migrator` takes the connection and the migration sources and
  builds a fresh Doctrine factory for every run.
- Core: the registry remembers which package added an item with
  `add()` (`Registry::origin()`) or a command (`commandsOf()`).
  `system.extension-list` returns the jobs, search sources and commands
  of each extension; **Extensions** in the backend also shows its
  screens.
- Backend: titles and descriptions of extensions are translated, the
  German texts of the official modules come with the backend.
- Core: `blocks:check` runs its checks through the new
  `Component\ComponentCheck`, which `extension:check` shares.
- Core: content an extension left behind when it was removed or updated
  no longer freezes a page. A block whose extension is gone, the view of
  a plugin, and a variant, option, field or area a block or layout no
  longer has stay as they were stored and are no error; new or changed
  ones still are. The edit mode shows a missing block as a placeholder
  that can be moved within its area and removed. A page whose layout is
  gone shows the first layout editors may choose.
- Skeleton: a new website brings only the core, the backend, the base
  theme, forms and SEO, so a small website keeps a short backend. The
  other official modules come with `composer require frootbox/<module>`
  and `php bin/frootbox migrate`. Existing websites keep their
  `composer.json` and do not change.

### Fixed

- Workbench: a build made in the console shows on the screen "Build"
  as the last run, so "Uploaded" works for it too.
- Backend: the settings of the view of a plugin (jobs, collections,
  news on a page) open in editing mode again; the panel said the
  block was gone.
- Backend: text typed on the website is saved as written, not in
  capitals where the theme shows it in capitals.
- Core: a large photo (24 million pixels) no longer runs out of memory
  on upload; the limit is raised for the image when PHP allows it.
- Migrate Frootbox 1: a file missing in Frootbox 1 or of a type Frootbox 2
  does not take is left out with a note instead of stopping the seed.
- Collections, News, Events, Jobs, People: publishing an entry makes the
  media of its further fields public too, e.g. a gallery or downloads;
  before, only its image became public and visitors got a 404 for the
  others.
- Core: a font an extension adds, e.g. imported from Google Fonts, can be
  chosen in the design in the same run that imported it, e.g. in a seed;
  before, the design only knew the fonts there were when the chain of
  themes was built. A removed font is gone in the same run too
  (`ExtensionFonts`, read again after every action).

- Core: a website that cannot load its configuration, e.g. uploaded
  without `.env`, answers with a page that says what to do (rename
  `.env.live`, upload `.env` or run `install`) instead of an empty 500,
  with status 503 and the reason in the error log of PHP. New
  `public/index.php` calls `Application::serve()`; the old call
  `Application::fromProjectRoot(...)->run()` keeps working without the
  page.

- Migration from Frootbox 1: a start page that only redirects to one of
  its pages is replaced by that page (its old address redirects to `/`),
  headings broken into lines by hand become one line with a soft hyphen
  where a word was split, and `form: true` also takes the form of a block
  such as `Form1`.

- Events: a ticked course that the provider's channel no longer shows,
  e.g. after its category was taken out, no longer breaks the page.
  "Courses soon" leaves it out, the dates of the course show none.
- Migrate Frootbox 1: a page gets the address it had live. When
  `pages.alias` ends in a counter such as `impressum-1` and the address
  without it still leads to the same page, the import takes that one;
  Frootbox 1 writes such counters when a page with an old address
  without UID is saved again. The other addresses become redirects, and
  no redirect gets the path of a page of the new website.
- Events: after a booking that came back with an error, the form keeps
  its key, so sending again books once. Before, a provider that booked
  but answered too late, e.g. while it sent its mail, led to a second
  booking when the visitor tried again.
- Core: a view that a theme or another module adds to a block shows its
  title, description and options in the language of the backend with
  the translations of that package, and keeps the further fields of
  its objects.
- Migrate Frootbox 1: only content that visitors see (visibility 2)
  is visible after the import; content only for signed-in editors stays
  hidden. A number from a placeholder stays a number only for an option
  of type `number`.
- Core: an image clearly wider than the last step of sizes also gets its
  own width, so a wide banner is no longer scaled up from 960 pixels.
- Forms: the number of submissions has its own key `{count} submission`.
  The shared key `{count} entry` read "Einsendungen" on other screens.
- Backend: the panel "Page" keeps the focus on the select after changing
  the visibility.
- Core, Backend, Shop: a full sync of the catalog in the browser no
  longer stops with "Internal Server Error" when the queue syncs at the
  same time. A locked database (SQLite "database is locked") answers
  503 with code `busy` and `Retry-After` instead of 500, as does the new
  `BusyException`; `<fb-form until>` sends a busy step again for about a
  minute, and the job of the queue steps back while someone syncs in
  the browser. A sync that waits for another one now answers 503
  instead of 409.

- Core: signing in works on a website that was updated but not migrated
  yet, so the superuser can start the migrations in the backend; before,
  every sign-in failed with 500 because sessions wrote columns the
  database did not have yet. Shortening the action log waits for the
  migration on SQLite too.
- Core: longer names of actions, queries, blocks and field types with
  dashes, such as `account.request-password-reset`, no longer fail the
  check of the name: the pattern of package names ran out of PCRE
  backtracking.
- Shop: Enter in a quantity field of the cart updates the cart instead
  of removing the first product; the form starts with a hidden button
  to update.
- Shop: the position of the catalog sync belongs to the catalog it came
  from. A provider names it with the new `ShopProvider::source()`; when
  it differs, e.g. in a copy of the website connected to another
  installation of the shop, the next sync takes the whole catalog
  instead of waiting for changes that never come. The first sync after
  the update takes the whole catalog once (migration
  `frootbox_shop_sync.source`).
- Core: without cron, a page request runs the queue only where the
  server sends the response first (PHP-FPM, now also LiteSpeed). With
  Apache and mod_fcgid the visitor waited for the jobs, and after 40
  seconds Apache answered with a 500; there the ticks of the hub run
  the queue.
- Shop: the catalog sync runs in short steps, each its own transaction,
  and goes on where the last one stopped. A whole catalog of a thousand
  products no longer holds the database for minutes, which on SQLite
  made other writes such as carts and sign-ins fail with "database is
  locked". The categories come first. `frootbox/shop/catalog.sync` does
  one step and says with `done` whether the sync is through; the job
  steps for up to 10 seconds and queues the next one, `shop:sync` steps
  to the end. Only one process syncs at a time, and the scheduler and
  webhook queue a sync only when none waits (new `Queue::pushOnce()`).
- Migrate: the old address of an object of Frootbox 1, such as a contact
  person, leads to the page that showed it, no longer to the page that
  happens to have the id of the object.
- Migrate: of several files in one field the import takes the one
  Frootbox 1 shows (highest order), and files of contact persons no
  longer land on the object with the same id.
- Migrate: navigations keep the order of Frootbox 1, highest `orderId`
  first; the import had them the other way round.
- Migrate: the blocks of a page keep the order of Frootbox 1, highest
  `orderId` first, as navigations already did.
- Migrate: file names with umlauts (e.g. `fähre.png`) find their alt
  text in the mapping however the file system spells them.
- Base theme: the page grid no longer overflows when a theme makes
  `--width` narrower than `--width-narrow` (e.g. fixed content widths
  per breakpoint); the narrow column stays within the content.
- Google Fonts: a variable font whose weights go up to 1000 (such as
  Nunito) keeps its range. The import read it as weight 400, so browsers
  faked bold text. Import such a font again to get the right files.
- Core: access tokens reach the website on Apache with PHP as FastCGI,
  usual on webspace. `public/.htaccess` of the skeleton passes the header
  `Authorization` on, and the core reads it from there. Without it the
  REST API, MCP and the hub got no token. Websites made before need the
  two lines in their `public/.htaccess`.
- Core: the status and the page "Connection" of the backend no longer
  fail on webspace that disables `disk_total_space()` or
  `disk_free_space()`; the status then has no disk space. Work after the
  response no longer needs `ignore_user_abort()`.
- Workbench: `workbench build` without `--with-content` no longer carries
  the empty SQLite database the build leaves in `storage/`. Uploaded over
  a running website, it replaced the database there. `var/` of a build is
  empty, the caches of the building machine stay home.
- Core: the page cache no longer loses a query parameter that a block
  declares when pages are cached at the same time. A lost `q` made every
  search get the cached search page without results.
- Core: images, files and videos in the objects of modules (articles,
  events, people, locations, jobs, entries of collections, forms) count
  as used. `media.delete` refuses a medium that a published object
  shows, `media.usages` lists objects with their kind and title (new
  field `kind`), and the filter "not used" in the media library leaves
  them out. Before, an image could be deleted while a live article
  showed it. Modules register nothing for this.
- Backend: the licence of the Lucide icons ships as `LICENSE-lucide`
  next to the icons of the backend and of every module whose `icon.svg`
  reuses them, as `DESIGN.md` already said.
- Forms: `entry.release` and `entry.delete` fail with 422 for an id
  without an entry and change nothing. Before, an empty id, e.g. from a
  dialog opened before its script, reported success for nothing.
- Backend: a dialog that a button fills in, e.g. to edit a category,
  opens only once the script is in. Before, a click right after loading
  opened it empty, and a new category could land at the top instead of
  below the chosen one.
- Workbench: names of builds and the time of a check use the time zone
  of the computer. Before, PHP ran in UTC (MAMP sets it in `php.ini`),
  and a build at 05:47 in Berlin was named `…-044714`.

- Workbench, skeleton: `public/.htaccess` opens itself again. Apache
  also reads the lock in the folder of the website above it, so with the
  right document root every address gave 403. A build adds the opening
  to older projects too.

- Core: pages with images no longer take PHP down on servers whose
  ImageMagick 6 crashes while writing AVIF. Imagick with ImageMagick 6
  writes no AVIF, and the test whether a format can be written keeps its
  answer in `var/cache/images/`: a test that never finished counts as no.

## [0.1.0] - 2026-11-04

The developer preview: the first version for developers outside the
project. Everything is new.

### Added

- Pages from blocks with a schema, layouts, areas, drafts, revisions and
  scheduled publishing.
- Themes with a parent chain, design tokens, fonts and site fields;
  the base theme and the demo theme Bohnenglück.
- The edit mode on the website and the backend under `/cms`: sitemap,
  media, users and roles with branches, navigations, redirects,
  categories, tags, settings, help and search.
- Languages with prefixes or domains, translated slugs and a fallback
  language.
- Every change is an action, every read a query, the same for the backend,
  the REST API under `/api/v1` with OpenAPI, and the console.
- Undo for every action, daily backups, a full page cache for guests and
  scheduled tasks with a queue.
- Consent for content of other services, video and map embeds.
- Mails over `mail()` of PHP, SMTP from the settings or `MAILER_DSN`.
- Official modules: news, forms with spam protection and reCAPTCHA,
  events, people, jobs, collections, SEO, search, statistics, Google
  Fonts, webhooks and storage in S3-compatible buckets.
- Tools: the workbench for many local websites and the import from
  Frootbox 1.
- Documentation for developers, a reference written from the code
  (`bin/frootbox reference:build`: actions, console, extension points,
  Twig functions, field types, events) and an `AGENTS.md` for coding
  agents in every new website.

[Unreleased]: https://github.com/Frootbox/frootbox/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/Frootbox/frootbox/releases/tag/v0.1.0
