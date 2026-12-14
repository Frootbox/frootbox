---
title: AI
about: [screen:backend.ai, action:ai.test, query:ai.usage, query:ai.status, action:ai.chat]
permission: ai.usage
order: 127
---
**AI** shows which provider answers for the AI of the website, what it
cost in a month and how much of the monthly limit is left. It appears
once a provider is installed, e.g. Anthropic.

## Set it up

1. Store the API key of the provider under **Settings**, at the
   provider.
2. Set a **monthly limit in US dollars** under **Settings**, **AI**.
   When the costs of the month reach it, the AI stops until the next
   month. The website goes on as before; only the AI is missing.
3. Choose **Test the connection**. It sends one short sentence and
   shows the answer, the tokens and what it cost.

## Who may use it

Admins may use the AI. For other roles, add the permission `ai.use`
under **Roles**. The AI acts with the rights of the person who asks: it
cannot change what that person could not change.

## In the editing mode

When the AI is there for you, you find it in three places. It only
suggests; nothing is saved until you apply it.

- **Write with AI** on the label of a headline, text or rich text of the
  page: rephrase, shorten, expand, correct, **Translate from** another
  language of the page, or an own instruction, notes for an empty
  field. The suggestion stands beside the text so far, with **Apply**,
  **Again** and **Discard**. Applying can be undone like any input.
- **Suggestion of the AI** below the alternative text in the image
  dialog: the AI sees a smaller copy of the image.
- **Title and description by the AI** in the panel **Page**: from the
  text of the draft; **Save** keeps them.

## The assistant

**Assistant** in the sidebar opens a chat. Ask how something works, or
say what to change, e.g. "Which pages have no description?" or "Rename
the page Team to Our team".

- It answers questions about using the backend from this help and
  finds content through the search and the sitemap.
- It acts with your rights. Every step stands in the chat, a change
  with **Undo** and in the log on the channel AI.
- Changes land in drafts. Before it publishes, deletes or changes
  anything about users, roles, settings or extensions, it asks with
  **Run** and **Decline**.
- The conversation stays while you move between screens, until you
  close the tab or choose **New conversation**. It is not saved.

## Costs

Each request counts with its tokens and the prices of its model, by
day, feature, person and model. You pay the provider directly; the
figures here are an estimate from its list prices.

**Prices** says where they come from: from the hub for a website
connected to frootbox.de, which keeps them up to date, else from the
module of the provider, or from `config/app.yaml` for an own contract.

## Privacy

Only what a feature sends goes to the provider, e.g. the text you work
on, never the whole website. For the assistant that is the
conversation and the results of the steps it runs, so also content it
reads. Name the provider as a processor in your
privacy policy.
