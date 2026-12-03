import { exec } from 'node:child_process';
import { before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { promisify } from 'node:util';

// Run apart from the main suite, as building takes a while
describe('Build', () => {
  const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const readAsset = (extension) => {
    const files = readdirSync(new URL('../build/assets/', import.meta.url)).filter(file => file.endsWith(extension));
    assert.equal(files.length, 1, `Expected one ${extension} asset`);
    return read(`build/assets/${files[0]}`);
  };
  let html;

  before(async () => {
    await promisify(exec)('npm run build:site', { cwd: new URL('../..', import.meta.url) });
    html = read('build/index.html');
  }, { timeout: 120_000 });

  test('Minifies the page', () => {
    assert.doesNotMatch(html, /\n/);
    assert.doesNotMatch(html, /<!--/);
  });

  // HM runs in site/ so that the benchmarks’ html-minifier.config.json, which removes them, doesn’t apply
  test('Keeps empty elements the script fills', () => {
    assert.match(html, /class="?status-dot/);
    assert.match(html, /data-count="?html/);
    assert.match(html, /data-count="?max/);
  });

  // LinkedIn needs `head` (and `body`), messengers like WhatsApp and Signal need quotes
  test('Keeps social markup readable for picky parsers', () => {
    assert.match(html, /<head>/);
    assert.match(html, /<body>/);
    for (const [, attributes] of html.matchAll(/<meta ([^>]*(?:og|twitter):[^>]*)>/g)) {
      assert.doesNotMatch(attributes, /=[^"]/, `Unquoted attribute in <meta ${attributes}>`);
    }
  });

  test('Points assets to the project path', () => {
    assert.match(html, /src="\/minifier-benchmarks\/assets\/[^"]+\.js"/);
    assert.match(html, /href="\/minifier-benchmarks\/assets\/[^"]+\.css"/);
  });

  test('Minifies the style sheet', () => {
    const css = readAsset('.css');
    assert.doesNotMatch(css.trim(), /\n/);
    assert.doesNotMatch(css, /\/\*|\t/);
  });

  // Template literals keep their line breaks, as the markup they hold must stay as written
  test('Minifies the script', () => {
    const js = readAsset('.js');
    assert.doesNotMatch(js, /\/\/ Renders/);
    assert.doesNotMatch(js, /urlRepo/);
  });

  test('Copies the logos', () => {
    assert.ok(readFileSync(new URL('../build/logo.png', import.meta.url)).length > 0);
    assert.match(read('build/logo.svg'), /<svg/);
  });

  for (const mode of ['html', 'max']) {
    test(`Compacts data/${mode}.json without changing it`, () => {
      const source = read(`public/data/${mode}.json`);
      const built = read(`build/data/${mode}.json`);
      assert.equal(built, JSON.stringify(JSON.parse(source)));
    });
  }
});