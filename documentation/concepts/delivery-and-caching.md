# Delivery and caching

## Fast for guests

Live (`APP_ENV=prod`), a guest gets each page from a **full-page cache**:
the HTML is built once and then delivered without database queries.
Every action that changes what visitors see empties it, including the
actions of modules that write through a repository; drafts don't. New
code empties it too: on the first request after the installed packages
or the file `BUILD` change, the core empties all of `var/cache`. After
copying single templates by hand, run:

```bash
php bin/frootbox cache:clear
```

A block whose output depends on the request, e.g. search results, tells
the core not to cache the page (`Delivery::withoutCache()`), otherwise
every query would fill the cache.

A block that shows data from another system, which changes without an
action in Frootbox (a calendar of bookings, stock), keeps the page in the
cache for a while only: `Delivery::cacheFor(300)`. The shortest time of
all blocks on the page counts; after it the next visitor gets a fresh
page.

Visitors never cause writes to the database. A module that records
something per visit, like statistics, appends lines to files in `var/`
and counts them into its tables on the next scheduled run.

## Visitors with a session

A cart or a signed-in customer needs a session. `Visitor\VisitorSession`
keeps values per package for the visitor of the current request:

```php
$session->set('acme/shop', 'cart', ['p1' => 2]);
$session->get('acme/shop', 'cart');
$session->regenerate(); // a new cookie on sign-in and sign-out
```

The cookie `fb_visitor` (HttpOnly, SameSite=Lax) only comes with the
first value, after something the visitor did, never from just looking at
a page. A session ends 30 days after the last request or when its last
value is removed. A visitor with a session gets every page without the
cache, marked `private, no-store`. Requests with an access token (REST
API, MCP) have no session. Encrypt secrets yourself with
`Security\Secrets` before you store them.

## Pages with a password

A page can need a password (`page.protect`, for one page or a branch).
Such a page never goes into the cache; visitors who entered the
password get it marked `private, no-store` and `noindex`. It is not in
the sitemap and not in the results of the site search. A module that
lists pages for visitors leaves them out the same way:

```php
if (null !== $outline->protectedBy($pageId)) {
    // Visitors need a password for this page.
}
```

## Live for editors

Signed-in users with the right to edit get the page without the cache,
with the **editor bar** at the bottom. **Edit** switches to the edit
mode on the website itself: click a text to change it, add, move and
remove blocks, see the draft as it will look.

## Development mode

With `APP_ENV=dev` there is no cache at all: templates, schemas,
manifests and styles are read again on every request. Change a file,
reload the page.

## Addresses

When the address of a published page changes, the old one answers with
a 301 to the new one. Further redirects are kept in the backend under
**Redirects**; addresses that were not found are listed there too.

Those redirects match the path only. Old addresses that differ in their
query alone, such as the product links of an old shop on one page, are
the job of an extension: it adds a `QueryRedirect` with a class that
implements `QueryRedirectSource` and returns the new path, or null.
Every GET with a query asks it before the page cache, so it answers
from the query and one lookup at most. Only paths of the website count.

```php
$registry->add(QueryRedirect::class, new QueryRedirect(OldShopLinks::class));
```
