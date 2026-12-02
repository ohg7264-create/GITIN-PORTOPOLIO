import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractSectionId,
  filterProjectsByCategory,
  formatProjectCountLabel,
  splitHeadingWords,
} from './portfolioHelpers';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';

test('splitHeadingWords splits multi-word Indonesian headings cleanly', () => {
  assert.deepEqual(
    splitHeadingWords('  Karya   Pilihan Terbaik  '),
    ['Karya', 'Pilihan', 'Terbaik']
  );
  assert.deepEqual(splitHeadingWords(''), []);
});

test('filterProjectsByCategory returns all projects when Semua is selected', () => {
  const all = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'Semua');
  assert.equal(all.length, 4);
});

test('filterProjectsByCategory narrows projects accurately by category', () => {
  const webApps = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'Web App');
  assert.equal(webApps.length, 2);
  assert.ok(webApps.every((p) => p.category === 'Web App'));

  const uiux = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'UI/UX');
  assert.equal(uiux.length, 1);
  assert.equal(uiux[0].id, 'portal-komputama');

  const branding = filterProjectsByCategory(PORTFOLIO_PROJECTS, 'Branding');
  assert.equal(branding.length, 1);
  assert.equal(branding[0].id, 'karsa-festival');
});

test('formatProjectCountLabel formats Indonesian count copy accurately', () => {
  assert.equal(formatProjectCountLabel(4, 'Semua'), 'Menampilkan 4 karya pilihan');
  assert.equal(
    formatProjectCountLabel(2, 'Web App'),
    'Menampilkan 2 karya di kategori Web App'
  );
});

test('extractSectionId strips leading hash cleanly', () => {
  assert.equal(extractSectionId('#karya'), 'karya');
  assert.equal(extractSectionId('tentang'), 'tentang');
});
