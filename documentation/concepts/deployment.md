# Deployment

Frootbox runs on ordinary web space: PHP 8.5 and a database, no Composer,
no build tools and no running processes on the server. Composer runs on
your computer; the server gets the finished folder.

## The folder

Upload the project with `vendor/`, without `.git`, `var/`, `.env` and,
when updating, without `storage/` and `public/media/` (they hold the
content of the live website).

1. **The web server shows `public/`, it is the document root.** Never
   the project folder: it holds `.env` and the database.
   `https://<address>/.env` must give 403 or 404. A `.htaccess` in the
   project folder locks it on Apache when the document root is wrong.
   The `.htaccess` in `public/` also passes the header `Authorization`
   on to PHP, which Apache with PHP as FastCGI drops otherwise: without
   it, API tokens and the connection to the hub do not work.
2. Create `.env` on the server: `APP_ENV=prod`, `DATABASE_URL`,
   `APP_SECRET`. A new website runs `php bin/frootbox install` once.
   Without `.env`, or with a configuration that cannot be read, every
   page answers 503 with a short note on what is missing; the reason is
   in the error log of PHP.
3. Set `app.url` in `config/app.yaml`, it is required live.
4. The web server may write to `storage/` and `var/`.
5. A cron job runs `php bin/frootbox schedule:run` every five minutes:
   scheduled publishing, backups, the queue, statistics, mails. Without
   a console, connect the website to the hub with its status on: the
   hub then asks it to run every five minutes (see
   [the hub](hub.md#the-schedule-without-cron)). Otherwise visitors
   run it.

## Updates

```bash
php bin/frootbox migrate        # backs up the database first
```

Live, the core empties `var/cache` by itself on the first request after
new code: when the installed packages change (`composer install` or
`update`) or when the file `BUILD` in the project names another build,
as every build of the workbench does. Compiled templates and cached pages
then come from the new code. Only after copying single files by hand,
run `php bin/frootbox cache:clear`.

Migrations only run forward. Read the Upgrade section of the
[changelog](../../CHANGELOG.md) before a new second digit (`0.1` to
`0.2`).

An update brings code, never content: the database and the media of the
live website stay as they are, so what editors did there is kept. New
pages that were prepared locally go there as a seed file over the REST
API, as drafts to publish on the live website:

```bash
FROOTBOX_API_TOKEN=… php bin/frootbox seed content/jobs.yaml --url https://www.example.com
```

See [the first page](../getting-started/installation.md#the-first-page)
for seed files.

## Backups

The database is backed up automatically before the first action of each
day and before every `migrate`, in `storage/backups/`. `backup:create`,
`backup:list`, `backup:prune` and `backup:restore` (SQLite) manage them.
A full backup is the database, `storage/` and `.env`. Restored on
another server, it brings the connection to the hub along; see
[the hub](hub.md#local-websites).

## Mails

Set the SMTP server of your mailbox in the backend under **Settings,
Email**, or `MAILER_DSN` in `.env`, and send a test mail there.

## Behind a proxy

Behind a load balancer, a CDN such as Cloudflare or a hoster's proxy,
PHP sees the proxy as the visitor, and plain `http` when HTTPS ends at
the proxy. Then every visitor shares one limit for signing in, the log
shows one address, and cookies miss `Secure`. List the proxies in
`config/app.yaml`:

```yaml
http:
  trusted_proxies: [10.0.0.0/8, 2001:db8::/32]
```

Only for requests from these addresses the core reads the visitor from
`X-Forwarded-For` (from the right, the first address that is not a
proxy of the list) and the scheme and port from `X-Forwarded-Proto` and
`X-Forwarded-Port`. The host never comes from a header: links and mails
use `app.url`. List only the proxies themselves; a network others can
send from lets anyone choose their address.
