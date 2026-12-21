# Nick McQueen Portfolio

Portfolio website for Nick McQueen, rebuilt with Vite, React, and TypeScript and deployed as a Cloudflare Worker with Static Assets.

Live site historically: [https://nicholasmcqueen.com/](https://nicholasmcqueen.com/) and [https://www.nicholasmcqueen.com/](https://www.nicholasmcqueen.com/)

## Local development

```bash
npm ci
npm run build
npx wrangler dev
```

For frontend-only work:

```bash
npm run dev
```

The Vite dev server does not run the Worker. Use `npx wrangler dev` after a build when you need `/api/contact`.

## Deploy

This project is meant to be deployed on your own Cloudflare account.

```bash
npm ci
npm run build
npx wrangler deploy
```

Cloudflare Workers Builds should use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

`npm run build` writes the SPA to `./dist`. Wrangler uploads that directory as Static Assets and serves `src/worker.ts` for `/api/*`.

## Contact form and Cloudflare Email Service

`POST /api/contact` validates the form, ignores the honeypot field, and sends mail only when the optional `EMAIL` binding is configured.

The `send_email` binding is commented out in `wrangler.jsonc` so the Worker can deploy before Email Service is set up. Until then, the API returns a clear error and the Contact page keeps direct email, phone, and `mailto:` fallbacks.

To enable sending to `mcvnick@gmail.com`:

1. Put `nicholasmcqueen.com` on Cloudflare DNS if it is not already there.
2. In the Cloudflare dashboard, open **Compute** > **Email Service** > **Email Sending** and onboard the domain.
3. Add and verify `mcvnick@gmail.com` as a destination address. On the Workers Free plan, Email Service can send only to verified destination addresses.
4. Uncomment the `send_email` block in `wrangler.jsonc`. Keep `destination_address` set to `mcvnick@gmail.com`.
5. If the onboarded sending domain is not `nicholasmcqueen.com`, update `CONTACT_FROM` in `wrangler.jsonc` to an address on that domain.
6. Run `npx wrangler types`, then `npm run build` and `npx wrangler deploy`.

The sender address must belong to a domain onboarded to Cloudflare Email Service. The Contact page still lists Nick's original public address, `nickmcqueen111@gmail.com`.

## Content and media

The rebuild keeps Nick's original bio, skills, project write-ups, project links, contact details, skill icons, social icons, favicon, starfield image, and Montserrat fonts.

The original walkthrough videos are preserved in `media/originals/`. Cloudflare Workers Static Assets currently allow files up to 25 MiB, so the site serves web copies from `public/media/`. The NSL video was already under that limit. The Pear Programming and Magic Card videos were re-encoded for the deployed site.

## Scripts

- `npm run dev` — Vite development server
- `npm run build` — Typecheck and production build
- `npx tsc --noEmit` — Frontend TypeScript check
- `npx wrangler deploy` — Deploy the Worker and static assets
