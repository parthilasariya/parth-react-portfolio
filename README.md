# Parth Ilasariya's portfolio

Live at https://parthilasariya.me/

A static Next.js site. All the text is in `content/site.ts`; the page is `app/page.tsx` and the styles are `app/globals.css`.

```bash
yarn install
yarn dev        # http://localhost:3000
yarn lint
yarn typecheck
yarn build      # writes the finished site to _static/
```

## Deploying

DigitalOcean deploys `main` automatically and serves the site from `_static`. It also installs Node and the packages first. Don't add an open-ended Node version such as `>=18` to `engines` in `package.json`: DigitalOcean picks the very newest release, which can fail to download.

To publish a change, run `yarn build` and commit `_static` along with the source.
