const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const test = require('node:test');
const ts = require('typescript');

class LitElement {
  updated() {}
}
const load = Module._load;
Module._load = function (id, ...args) {
  if (id === 'lit') return { LitElement, css() {}, html() {} };
  if (id === 'lit/decorators.js') return { property: () => () => {} };
  return load.call(this, id, ...args);
};
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
      experimentalDecorators: true, useDefineForClassFields: false },
  }).outputText, filename);
};
let LayoutCard;
global.customElements = { define(name, cls) { if (name === 'layout-card') LayoutCard = cls; } };
global.window = {};
global.document = { createElement: (name) => ({ localName: name }) };
require('../src/layout-card.ts');

test('the inner layout is complete before it can be attached', () => {
  // Card helpers never resolve: anything set afterwards would come too late.
  window.loadCardHelpers = () => new Promise(() => {});
  const card = new LayoutCard();
  card.hass = { dockedSidebar: 'docked' };
  card.lovelace = { editMode: true };
  card._layoutType = 'hui-masonry-view';
  card._config = { cards: [] };
  card.updated(new Map([['_config', undefined]]));
  const inner = card._layoutElement;
  assert.equal(inner.hass, card.hass);
  assert.equal(inner.narrow, false);
  assert.equal(inner.lovelace.editMode, false);
  assert.equal(inner.index, 1);
  assert.deepEqual(inner.path, []);
});
