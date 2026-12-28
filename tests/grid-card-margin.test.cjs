const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const test = require('node:test');
const ts = require('typescript');

class LitElement {}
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
let GridLayout;
global.customElements = { define(name, cls) { if (name === 'grid-layout') GridLayout = cls; } };
global.document = { createElement: () => ({}) };
require('../src/layouts/grid.ts');

function styleFor(layout) {
  const grid = new GridLayout();
  let added;
  grid._config = { cards: [], layout };
  grid.shadowRoot = { querySelector: () => null, appendChild: (el) => { added = el.innerHTML; } };
  grid.firstUpdated();
  return added;
}

test('card_margin is used, including zero', () => {
  assert.match(styleFor({ card_margin: '2px' }), /--card-margin: 2px;/);
  assert.match(styleFor({ card_margin: 0 }), /--card-margin: 0;/);
});

test('without card_margin the previous margin is kept', () => {
  assert.match(styleFor(undefined), /--card-margin: var\(--masonry-view-card-margin, 4px 4px 8px\);/);
});
