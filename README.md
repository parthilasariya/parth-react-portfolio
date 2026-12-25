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

DigitalOcean serves the committed `_static` folder; it does not run a build. To publish a change, run `yarn build` and commit `_static` along with the source.
