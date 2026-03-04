var capacitorRawHttp = (function (exports, core) {
    'use strict';

    const RawHttp = core.registerPlugin('RawHttp', {
        web: () => Promise.resolve().then(function () { return web; }).then((m) => new m.RawHttpWeb()),
    });

    class RawHttpWeb extends core.WebPlugin {
        async postFile(_options) {
            throw this.unimplemented('postFile is not available on web.');
        }
    }

    var web = /*#__PURE__*/Object.freeze({
        __proto__: null,
        RawHttpWeb: RawHttpWeb
    });

    exports.RawHttp = RawHttp;

    return exports;

})({}, capacitorExports);
//# sourceMappingURL=plugin.js.map
