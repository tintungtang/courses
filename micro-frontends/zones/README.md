# Next.js Multi-Zones Ecommerce Demo

This repo is a pnpm monorepo that demonstrates a small ecommerce site split into three independently runnable Next.js App Router zones.

## Apps

- `apps/shell`: the main ecommerce shell, served at `/` on port `3000`
- `apps/products`: the product catalog zone, served under `/products` on port `3001`
- `apps/orders`: the order management zone, served under `/orders` on port `3002`

## Shared Packages

- `packages/ui`: shared React components used by every zone
- `packages/types`: shared TypeScript domain types
- `packages/data`: shared demo data

## Architecture

```mermaid
flowchart LR
  Browser["Browser<br/>http://localhost:3000"] --> Shell["Shell app<br/>apps/shell<br/>port 3000"]

  Shell --> ShellRoutes["Shell-owned routes<br/>/, /cart, /checkout"]
  Shell -- "rewrite /products/:path*" --> Products["Products zone<br/>apps/products<br/>port 3001<br/>basePath: /products"]
  Shell -- "rewrite /orders/:path*" --> Orders["Orders zone<br/>apps/orders<br/>port 3002<br/>basePath: /orders"]

  Shell --> UI["packages/ui"]
  Products --> UI
  Orders --> UI

  Shell --> TypesData["packages/types<br/>packages/data"]
  Products --> TypesData
  Orders --> TypesData
```

The shell is the single public entry point during the demo. It keeps users on one origin, then forwards selected URL paths to independently running Next.js apps.

## How Multi-Zones Works

Each zone is a separate Next.js app. The shell owns the public origin and proxies route segments to the other apps with `rewrites` in `apps/shell/next.config.ts`.

The products app sets `basePath: "/products"`, so it renders as if it lives under `/products`. The orders app sets `basePath: "/orders"` for the same reason.

The shell rewrite rules map:

- `/products` and `/products/:path*` to `http://localhost:3001/products`
- `/orders` and `/orders/:path*` to `http://localhost:3002/orders`

That lets users browse one ecommerce site from `http://localhost:3000`, while the catalog and orders zones remain independently owned, developed, and deployed.

## Multi-Zones vs Module Federation

| Topic | Multi-Zones | Module Federation |
| --- | --- | --- |
| Main idea | Compose whole apps by URL path. | Share components or modules at runtime. |
| What the shell loads | A route such as `/products` or `/orders`. | Remote JavaScript exposed by another build. |
| Best fit | Separate product areas, teams, deployments, and route ownership. | Reusing live UI pieces such as a cart widget, header, or product card across apps. |
| Coupling | Lower runtime coupling because each zone serves its own pages. | Higher runtime coupling because the host and remotes must agree on exposed modules, shared dependencies, and compatible versions. |
| Failure shape | If one zone is down, the affected path fails while other shell routes can keep working. | If a remote component fails to load, the page using that component needs a fallback. |
| Beginner mental model | "The shell sends `/products` traffic to the products app." | "The shell imports a component from another app while the page is running." |

### Path-Based Composition vs Runtime Component Sharing

This demo uses path-based composition. The shell owns the public URL and rewrites paths to other apps:

- `/products` goes to the products app.
- `/orders` goes to the orders app.
- `/cart` and `/checkout` stay inside the shell app.

That means each zone can be developed and deployed like a normal Next.js app. The contract between apps is mostly the URL structure, shared packages, and any backend APIs they agree to use.

Module Federation solves a different problem: runtime component sharing. In that model, a page in one app can load a component from another app at runtime. That is useful when teams need to share live UI without publishing a package first, but it also means the host page depends on that remote JavaScript being available and compatible.

For this training demo, Multi-Zones is easier to explain first because learners can see the boundary in the browser URL and in `next.config.ts`.

## Run The Demo

Install dependencies:

```bash
pnpm install
```

Run all zones:

```bash
pnpm dev
```

Open:

- Shell: `http://localhost:3000`
- Products zone directly: `http://localhost:3001/products`
- Orders zone directly: `http://localhost:3002/orders`

You can also run each app separately:

```bash
pnpm dev:shell
pnpm dev:products
pnpm dev:orders
```

## Demo Script

Use this flow for a beginner-friendly walkthrough.

### 1. Run all apps

From the repo root, run:

```bash
pnpm dev
```

Explain that this starts three separate Next.js dev servers:

- Shell on `http://localhost:3000`
- Products on `http://localhost:3001/products`
- Orders on `http://localhost:3002/orders`

### 2. Open the shell

Open:

```bash
open http://localhost:3000
```

Point out that the user starts in one place: the shell. In a real product, this is the public website origin.

### 3. Navigate to the products zone

Open or click through to:

```bash
open http://localhost:3000/products
```

Explain that the browser is still on port `3000`, but the shell rewrite sends this request to the products app on port `3001`.

### 4. Navigate to the orders zone

Open or click through to:

```bash
open http://localhost:3000/orders
```

Explain the same pattern: the browser stays on the shell origin, and the shell forwards `/orders` traffic to the orders app on port `3002`.

### 5. Explain independent apps

Show the app folders:

- `apps/shell`
- `apps/products`
- `apps/orders`

Each app has its own `package.json`, `app` directory, and `next.config.ts`. The teams can work on their own route area without putting every page into one large Next.js app.

The shared packages are still useful, but they are build-time sharing:

- `packages/ui` for common components
- `packages/types` for TypeScript types
- `packages/data` for demo data

### 6. Show rewrites and basePath configs

Open `apps/shell/next.config.ts` and show the rewrite rules:

```ts
{
  source: "/products/:path*",
  destination: "http://localhost:3001/products/:path*"
}
```

Then open `apps/products/next.config.ts`:

```ts
const nextConfig = {
  basePath: "/products"
};
```

Repeat with `orders`:

```ts
const nextConfig = {
  basePath: "/orders"
};
```

The practical rule is: the shell rewrite destination and the zone `basePath` must agree. If the products app thinks it lives under `/products`, the shell should forward traffic to `/products`, not to the app root.

### 7. Stop the products app and explain zone failure isolation

Stop only the products dev server. If you are running `pnpm dev`, stop the full command with `Ctrl+C`, then restart only the shell and orders apps in separate terminals:

```bash
pnpm dev:shell
pnpm dev:orders
```

Now open:

```bash
open http://localhost:3000/products
open http://localhost:3000/orders
open http://localhost:3000/cart
```

Use this moment to explain failure isolation:

- `/products` fails because the products zone is unavailable.
- `/orders` still works because the orders zone is running.
- `/cart` still works because it belongs to the shell.

This is one of the practical benefits of route-level composition. A zone can have a problem without taking down every route in the experience.

## Build And Lint

```bash
pnpm build
pnpm lint
```

## Troubleshooting

### BasePath Issues

Products and orders are mounted with `basePath` in their own `next.config.ts` files:

- `apps/products/next.config.ts` uses `basePath: "/products"`
- `apps/orders/next.config.ts` uses `basePath: "/orders"`

If a zone works on its root port but fails through the shell, confirm the shell rewrite includes the same prefix in the destination. For example, `/products/:path*` should proxy to `http://localhost:3001/products/:path*`, not `http://localhost:3001/:path*`.

Use `next/link` for internal zone links so Next.js can apply the zone base path. Use plain absolute links only when intentionally navigating back to shell-owned routes such as `/`, `/cart`, or `/checkout`.

### Broken Links Between Zones

Cross-zone links should use the public shell paths:

- Shell to products: `/products`
- Shell to orders: `/orders`
- Products detail pages: `/products/sku-1001`
- Orders detail pages: `/orders/ord-24001`

When browsing through `http://localhost:3000`, do not link directly to `http://localhost:3001` or `http://localhost:3002` from app UI. Direct app ports are useful for development checks, but user-facing navigation should stay on the shell origin.

### Port Conflicts

The demo expects these ports:

- Shell: `3000`
- Products: `3001`
- Orders: `3002`

If `pnpm dev` fails because a port is already in use, stop the process using that port or change both the app script and the matching shell rewrite. For example, if products moves from `3001` to `3011`, update `apps/products/package.json` and the products destinations in `apps/shell/next.config.ts`.

### Rewrites Not Working

Rewrites are owned by the shell app in `apps/shell/next.config.ts`. After changing rewrites, restart `pnpm dev`; Next.js does not reliably apply config changes to an already-running dev server.

Check each zone directly first:

```bash
open http://localhost:3001/products
open http://localhost:3002/orders
```

Then check through the shell:

```bash
open http://localhost:3000/products
open http://localhost:3000/orders
```

If direct zone URLs work but shell URLs fail, the issue is usually a shell rewrite destination, a port mismatch, or a missing `basePath` prefix.
