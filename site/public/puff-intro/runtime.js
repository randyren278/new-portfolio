/* Local compatibility adapter; renderer factories are unchanged. */
window.ReferenceModules = (() => {
  const factories = new Map(), cache = new Map();
  function require(id) {
    if (cache.has(id)) return cache.get(id);
    const exports = {}; cache.set(id, exports);
    const factory = factories.get(id);
    if (!factory) throw new Error(`Missing reference module ${id}`);
    factory({i: require, s(table) {
      for (let i = 0; i < table.length; i += 3) {
        Object.defineProperty(exports, table[i], {value:table[i + 2], enumerable:true});
      }
    }});
    return exports;
  }
  return {register(id, factory) { factories.set(id, factory); }, require,
    override(id, value) { cache.set(id, value); }};
})();
