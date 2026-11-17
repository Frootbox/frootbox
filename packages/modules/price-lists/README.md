# frootbox/price-lists

Price lists for the Frootbox CMS in the style of a menu: sections with
items, each with an optional number, a name, a description and one to
four prices with a label such as "250 g" or "small", in every language
of the website. Drafts and versions like every content, and a block for
any theme.

- **Price list** (`frootbox/price-lists/PriceList`) shows a published
  list, chosen in its options (`list`). Each item has its name on the
  left and its prices on the right with a dotted line in between, the
  description below. On narrow screens the prices move below the name.
  Amounts follow the language of the content, e.g. "9,50 €" in German.

Price lists have no tables: drafts and published versions live in
`revisions`.

## Actions

| Action | What it does |
|---|---|
| `frootbox/price-lists/list.create` | A new list with texts and currency, as a draft |
| `frootbox/price-lists/list.update` | Texts or currency |
| `frootbox/price-lists/list.section-add` | A section; the result names its `key` |
| `frootbox/price-lists/list.section-update` | Texts of a section, or its position |
| `frootbox/price-lists/list.section-remove` | A section with its items |
| `frootbox/price-lists/list.item-add` | An item with its prices; the result names its `key` |
| `frootbox/price-lists/list.item-update` | Texts, prices, number, section or position of an item |
| `frootbox/price-lists/list.item-remove` | An item |
| `frootbox/price-lists/list.publish` | Puts the draft online, once complete |
| `frootbox/price-lists/list.discard`, `.delete` | Throws away the draft, deletes the list |

The queries `frootbox/price-lists/list.list`, `.show` and `.choices` read
them. Prices are given as a list:

```json
{"prices": [{"amount": "9.50", "labels": {"de": "250 g"}}, {"amount": 32, "labels": {"de": "1 kg"}}]}
```

## Backend

With `frootbox/backend` installed, the screen "Price lists" appears in
the sidebar at `/cms/price-lists`.

## Source and issues

This package is developed in the [Frootbox monorepo](https://github.com/Frootbox/frootbox)
and mirrored here read-only. Questions, bugs and ideas go there, see the
[documentation](https://github.com/Frootbox/frootbox/tree/main/documentation).

## License

MIT
