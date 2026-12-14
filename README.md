# Angular product catalog

A reactive forms example built with Angular 22, TypeScript 6 and an in-memory product API. Changes last until the page reloads.

## Start locally

Use Node.js 24.15 or later in the 24.x series and npm.

```sh
npm ci
npm start
```

Open [the catalog](http://localhost:4200/products). Select a product to see its details. Use **Add Product** or **Edit** to change the name, code, rating, tags and description. Unsaved changes trigger a confirmation when you navigate away.

## Verify changes

| Command | What it checks |
| --- | --- |
| `npm test` | Runs the Vitest suite once |
| `npm run lint` | Checks application types with TypeScript |
| `npm run build-prod` | Builds the production bundle in `dist/angular-crud/` |

To check persistence during navigation, create a product, find it in the list, change its name, then delete it. Reloading restores the sample data.

Netlify uses the production command and publish directory in `netlify.toml`. The bundled `_redirects` file routes deep links back to the app.
