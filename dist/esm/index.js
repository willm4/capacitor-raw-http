import { registerPlugin } from '@capacitor/core';
const RawHttp = registerPlugin('RawHttp', {
    web: () => import('./web').then((m) => new m.RawHttpWeb()),
});
export * from './definitions';
export { RawHttp };
//# sourceMappingURL=index.js.map