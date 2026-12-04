import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { rehypeScrollTables } from '../scripts/rehype-scroll-tables.mjs';

const element = (tagName, children = [], properties = {}) => ({ type: 'element', tagName, properties, children });
const text = value => ({ type: 'text', value });

test('article tables fit the reading column and wrap cell text instead of forcing horizontal reading', () => {
  const css = readFileSync('src/styles/open-index.css', 'utf8');
  const table = css.match(/\.sl-markdown-content \.wiki-table-scroll table\s*\{([^}]+)\}/)[1];
  assert.match(table, /(?:^|;)\s*width: 100%/);
  assert.match(table, /max-width: 100%/);
  assert.match(table, /table-layout: fixed/);
  assert.doesNotMatch(table, /max-content|min-width/);
  assert.match(css, /\.sl-markdown-content :is\(th,td\)\s*\{[^}]*white-space: normal;[^}]*overflow-wrap: break-word;/);
  assert.match(css, /\.sl-markdown-content :is\(th,td\) :is\(a,code\)\s*\{ overflow-wrap: anywhere;/);
  assert.match(css, /\.sl-markdown-content :is\(th,td\):first-child\s*\{ width: 33%;/);
  assert.match(css, /\.wiki-table-scroll\s*\{[^}]*overflow-x: auto/);
});

test('table wrappers preserve original semantics, cells and links', () => {
  const table = element('table', [element('tbody', [element('tr', [element('td', [element('a', [text('Source')], { href: '/library/reading-and-sources/' })])])])]);
  const original = structuredClone(table);
  const tree = { type: 'root', children: [element('h2', [text('Comparison')], { id: 'comparison' }), table] };
  rehypeScrollTables()(tree);
  const wrapper = tree.children[1];
  assert.equal(wrapper.tagName, 'div');
  assert.equal(wrapper.properties.role, 'region');
  assert.equal(wrapper.properties.tabIndex, 0);
  assert.equal(wrapper.properties.ariaLabel, 'Comparison — scrollable table');
  assert.equal(wrapper.children[0], table);
  assert.deepEqual(table, original);
  assert.equal(tree.children[0].properties.id, 'comparison');
});

test('a caption supplies the accessible name and repeated processing is idempotent', () => {
  const table = element('table', [element('caption', [text('Published results')])]);
  const tree = { type: 'root', children: [table] };
  const transform = rehypeScrollTables();
  transform(tree);
  assert.equal(tree.children[0].properties.ariaLabel, 'Published results — scrollable table');
  const once = structuredClone(tree);
  transform(tree);
  assert.deepEqual(tree, once);
});

test('documents without tables and non-table code are unchanged', () => {
  const tree = { type: 'root', children: [element('p', [text('A source-led article.')]), element('pre', [element('code', [text('<table> is a code example.')])])] };
  const original = structuredClone(tree);
  rehypeScrollTables()(tree);
  assert.deepEqual(tree, original);
});
