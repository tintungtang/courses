import { registerRemotes } from '@module-federation/enhanced/runtime';

let orderRemoteRegistered = false;

export function registerOrderRemote() {
  if (orderRemoteRegistered) {
    return;
  }

  registerRemotes([
    {
      name: 'order',
      entry: 'http://localhost:4202/remoteEntry.js',
      type: 'global',
    },
  ]);

  orderRemoteRegistered = true;
}
