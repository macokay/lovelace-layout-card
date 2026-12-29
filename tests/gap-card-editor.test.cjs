const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const test = require('node:test');
const ts = require('typescript');

class LitElement {
  dispatchEvent(event) { this.sent = event.detail; }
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
let GapCardEditor;
global.HTMLElement = class {};
global.customElements = { define(name, cls) { if (name === 'gap-card-editor') GapCardEditor = cls; } };
global.window = {};
require('../src/gap-card.ts');

test('a cleared field is removed from the card, everything else is kept', () => {
  const editor = new GapCardEditor();
  const card = { type: 'custom:gap-card', view_layout: { column: 2 } };
  editor._valueChanged({ stopPropagation() {}, detail: { value: { ...card, height: 120, size: undefined } } });
  assert.deepEqual(editor.sent.config, { ...card, height: 120 });
  editor._valueChanged({ stopPropagation() {}, detail: { value: { ...card, height: '', size: 0 } } });
  assert.deepEqual(editor.sent.config, { ...card, size: 0 });
});
