import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

test('theme switch and mobile menu stay enabled after Astro replaces html attributes', () => {
  const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  const script = layout.split('<script is:inline>').slice(1)
    .map(block => block.split('</script>')[0])
    .find(code => code.includes('applyTheme'));
  const root = () => ({
    classList: new Set(),
    setAttribute(name, value) { this[name] = value; },
  });
  const document = Object.assign(new EventTarget(), {
    documentElement: root(),
    querySelector: () => null,
  });
  let theme = null;
  runInNewContext(script, {
    document,
    localStorage: { getItem: () => theme },
    window: { matchMedia: () => ({ matches: false }) },
  });
  assert.ok(document.documentElement.classList.has('js'));
  assert.equal(document.documentElement['data-theme'], 'light');

  theme = 'dark';
  document.documentElement = root();
  document.dispatchEvent(new Event('astro:after-swap'));
  assert.ok(document.documentElement.classList.has('js'));
  assert.equal(document.documentElement['data-theme'], 'dark');
});
