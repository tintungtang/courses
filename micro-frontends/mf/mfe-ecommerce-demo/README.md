# MFE Ecommerce Demo

Small Nx micro-frontends ecommerce demo using Module Federation.

## Architecture Overview

This workspace contains one ecommerce shell application and two remote
applications:

- The `host` app is the main Angular shell that users open in the browser.
- The `product` app is an Angular remote that owns the product catalog route.
- The `order` app is a React remote that owns the order checkout UI.
- The `libs/shared/contracts` library is available for shared TypeScript
  contracts between apps.

```mermaid
flowchart TD
  Browser[Browser] --> Host[Angular Host Shell]
  Host --> Navigation[Navigation and Layout]
  Host --> Runtime[Module Federation Runtime Loading]
  Runtime --> Product[Angular Product Remote]
  Runtime --> Order[React Order Remote]
  Contracts[Shared Contracts Library] --> Host
  Contracts --> Product
  Contracts --> Order
  Product --> ProductUI[Product Feature UI and Business Logic]
  Order --> OrderUI[Order Feature UI and Business Logic]
```

The host owns the browser entry point, top-level navigation, and shared page
layout. It decides when a remote feature should be loaded and where that feature
is mounted in the shell.

The remotes own their feature UI and business logic. The product remote owns the
product catalog experience, while the order remote owns the checkout experience.
Shared contracts keep the apps aligned on TypeScript shapes without moving
feature ownership into the host.

In local development, Nx starts the host and the remotes together. The host runs
on port `4200`, then loads remote code from the product app on port `4201` and
the order app on port `4202`.

## Stack

- Nx 23.0.0
- pnpm
- TypeScript
- Angular host application: `host`
- Angular remote application: `product`
- React remote application: `order`
- Webpack Module Federation

## Apps and Responsibilities

| App       | Framework | Role                   | Port |
| --------- | --------- | ---------------------- | ---- |
| `host`    | Angular   | Shell application      | 4200 |
| `product` | Angular   | Product catalog remote | 4201 |
| `order`   | React     | Order checkout remote  | 4202 |

### `host`

The host is the shell application. It owns the main layout, top-level routing,
and the browser entry point at [http://localhost:4200](http://localhost:4200).

It loads:

- `product/Routes` as an Angular route at `/product`
- `order/Module` through an Angular adapter component at `/order`

### `product`

The product remote is an Angular application. It exposes its route list as
`product/Routes`, so the host can lazy-load the product catalog when a user
visits `/product`.

Local URL: [http://localhost:4201](http://localhost:4201)

### `order`

The order remote is a React application. It exposes a React component as
`order/Module`, and the Angular host mounts that component through an adapter
component when a user visits `/order`.

Local URL: [http://localhost:4202](http://localhost:4202)

## How Module Federation Works in This Demo

Module Federation lets one application load code that is built and served by
another application at runtime.

In this demo:

1. `host/module-federation.config.ts` declares two remotes:
   `product` and `order`.
2. `product/module-federation.config.ts` exposes `./Routes` from
   `product/src/app/remote-entry/entry.routes.ts`.
3. `order/module-federation.config.ts` exposes `./Module` from
   `order/src/remote-entry.ts`.
4. When the host route changes to `/product`, Angular lazy-loads
   `product/Routes`.
5. When the host route changes to `/order`, the host loads `order/Module` from
   `http://localhost:4202/remoteEntry.js` and renders the React component inside
   Angular.

During local development, this command starts the host and both remotes:

```sh
pnpm start:all
```

That command runs:

```sh
nx serve host --devRemotes=product,order
```

Nx uses `--devRemotes=product,order` to serve the remotes in development mode
while serving the host.

## Install

Install dependencies from the workspace root:

```sh
pnpm install
```

## Run Host and Remotes

Start the host and both remotes together:

```sh
pnpm start:all
```

Equivalent aliases:

```sh
pnpm start
pnpm dev:all
```

Open the host:

[http://localhost:4200](http://localhost:4200)

The local apps run on these ports:

| App       | URL                                            |
| --------- | ---------------------------------------------- |
| `host`    | [http://localhost:4200](http://localhost:4200) |
| `product` | [http://localhost:4201](http://localhost:4201) |
| `order`   | [http://localhost:4202](http://localhost:4202) |

Run apps individually:

```sh
pnpm start:host
pnpm start:product
pnpm start:order
```

The individual commands are useful when debugging one app at a time. For the
normal demo flow, use `pnpm start:all` so the host can reach both remotes.

## Build

Build all three applications:

```sh
pnpm build
```

Equivalent command:

```sh
pnpm build:all
```

The scripts run:

```sh
nx run-many -t build -p host,product,order
```

Build one app at a time:

```sh
pnpm nx build host
pnpm nx build product
pnpm nx build order
```

## Lint

```sh
pnpm lint
```

## Common Troubleshooting

### `pnpm` is not installed

This workspace uses `pnpm`. Install it with Corepack:

```sh
corepack enable
corepack prepare pnpm@latest --activate
```

Then install dependencies again:

```sh
pnpm install
```

### Port `4200`, `4201`, or `4202` is already in use

Stop the process using the port, then run the demo again:

```sh
pnpm start:all
```

Expected ports:

- `host`: `http://localhost:4200`
- `product`: `http://localhost:4201`
- `order`: `http://localhost:4202`

### The host loads, but a remote route fails

Make sure all apps are running together:

```sh
pnpm start:all
```

Then check these URLs directly:

```sh
open http://localhost:4201
open http://localhost:4202
open http://localhost:4202/remoteEntry.js
```

If `remoteEntry.js` does not load, the order remote is not running correctly.

### Browser shows a CORS or remote loading error

Restart the local dev servers:

```sh
pnpm start:all
```

The product remote is configured with an
`Access-Control-Allow-Origin: *` development header, and the order remote is
loaded by the host from `http://localhost:4202/remoteEntry.js`.

### Dependency or Nx cache issues

Reset Nx cache and reinstall dependencies:

```sh
pnpm nx reset
rm -rf node_modules
pnpm install
pnpm start:all
```

## Project Notes

- Business logic is intentionally minimal.
- The product remote is generated with `@nx/angular:remote`.
- The order remote is generated with `@nx/react:remote`.
- Nx 23 marks these Module Federation generators as deprecated ahead of Nx 24, but they are still available in the latest stable Nx 23 line used here.
