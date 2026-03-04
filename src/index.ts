import { registerPlugin } from '@capacitor/core';

import type { RawHttpPlugin } from './definitions';

const RawHttp = registerPlugin<RawHttpPlugin>('RawHttp', {
  web: () => import('./web').then((m) => new m.RawHttpWeb()),
});

export * from './definitions';
export { RawHttp };
