import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs/promises';
import { existsSync } from 'fs';

const readSites = async file => JSON.parse(await fs.readFile(new URL(`../${file}`, import.meta.url), 'utf8'));
const sites = await readSites('sites.json');
const sitesPool = await readSites('sites.pool.json');

// HTML Minifier’s backtest uses the same sample set; keep both in sync when changing either
const fileSitesBacktest = '../html-minifier/backtest/sites.json';
const hasSitesBacktest = existsSync(new URL(`../${fileSitesBacktest}`, import.meta.url));

describe('sites.json', () => {
  it('Lists HTTPS URLs only', () => {
    for (const [name, url] of Object.entries(sites)) {
      assert.equal(new URL(url).protocol, 'https:', name);
    }
  });

  it('Lists no URL twice', () => {
    const urls = Object.values(sites);
    assert.equal(new Set(urls).size, urls.length);
  });

  // Names double as input and output file names
  it('Uses names that are valid file names', () => {
    for (const name of Object.keys(sites)) {
      assert.match(name, /^[^/\\:*?"<>|]+$/, name);
    }
  });

  it('Matches HTML Minifier’s backtest sites.json', { skip: !hasSitesBacktest && 'html-minifier not checked out next to this project' }, async () => {
    assert.deepEqual(Object.entries(sites), Object.entries(await readSites(fileSitesBacktest)));
  });
});

describe('sites.pool.json', () => {
  const entriesPool = Object.values(sitesPool).flatMap(section => Object.entries(section));

  it('Has “candidates,” “failing,” and “discarded” sections only', () => {
    assert.deepEqual(Object.keys(sitesPool), ['candidates', 'failing', 'discarded']);
  });

  it('Lists HTTPS URLs only', () => {
    for (const [name, url] of entriesPool) {
      assert.equal(new URL(url).protocol, 'https:', name);
    }
  });

  it('Shares no names or URLs between sections or with sites.json', () => {
    const names = new Set(Object.keys(sites));
    const urls = new Set(Object.values(sites));
    for (const [name, url] of entriesPool) {
      assert.ok(!names.has(name), name);
      assert.ok(!urls.has(url), url);
      names.add(name);
      urls.add(url);
    }
  });

  // Catches re-added sites whose name and URL both differ slightly
  it('Shares no domains between sections or with sites.json', () => {
    const getDomain = url => new URL(url).hostname.replace(/^www\./, '');
    const domains = new Map(Object.entries(sites).map(([name, url]) => [getDomain(url), `${name} (sites.json)`]));
    for (const [section, entries] of Object.entries(sitesPool)) {
      const domainsSection = Object.entries(entries).map(([name, url]) => [getDomain(url), `${name} (${section})`]);
      for (const [domain, label] of domainsSection) {
        assert.ok(!domains.has(domain), `${label} shares ${domain} with ${domains.get(domain)}`);
      }
      for (const [domain, label] of domainsSection) domains.set(domain, label);
    }
  });
});