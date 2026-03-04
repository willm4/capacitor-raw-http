import { WebPlugin } from '@capacitor/core';
export class RawHttpWeb extends WebPlugin {
    async postFile(_options) {
        throw this.unimplemented('postFile is not available on web.');
    }
}
//# sourceMappingURL=web.js.map