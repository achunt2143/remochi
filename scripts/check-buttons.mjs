// Run after build:lib. Check the markup consumers receive from the package.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const { Button } = createRequire(import.meta.url)('../dist/index.cjs');
for (const type of ['normal', 'warning', 'affirmative', 'blue', 'disabled', 'dropdown']) {
  const html = renderToStaticMarkup(createElement(Button, { type }, 'Open'));
  assert.equal(html.replace(/<[^>]+>/g, ''), '(Open)', type);
  assert.doesNotMatch(html, /<(svg|img)\b/, type);
  assert.equal(html.match(/<span [^>]*aria-hidden="true"[^>]*>[()]<\/span>/g)?.length, 2, type);
}
console.log('PASS All six command variants keep two decorative caps and a text label.');
