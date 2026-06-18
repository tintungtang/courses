import type { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'order',
  exposes: {
    './Module': './src/remote-entry.ts',
    './CartButton': './src/app/cart-button.tsx',
    './CardButtonV2': './src/app/card-button-v2.tsx',
  },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
