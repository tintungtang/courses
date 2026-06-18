import { Route } from '@angular/router';
import { RemoteEntry } from './entry';

// Module Federation wiring: the host imports this exposed route list as product/Routes.
export const remoteRoutes: Route[] = [{ path: '', component: RemoteEntry }];
