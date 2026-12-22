// Run after build:lib. Requires a Playwright browser, as for nubbin-diff.
// BROWSER=firefox npm run check:panels also exercises Gecko.
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { chromium, firefox } from 'playwright';

const bundle = await build({
  write: false,
  bundle: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  stdin: {
    loader: 'jsx',
    resolveDir: process.cwd(),
    contents: `
      import React from 'react';
      import { createRoot } from 'react-dom/client';
      import { flushSync } from 'react-dom';
      import { NubbinDivider, Repanel, RepanelStack } from './dist/index.esm.js';
      const root = createRoot(document.querySelector('main'));
      const ref = React.createRef();
      window.mount = keepPast => flushSync(() => root.render(
        <RepanelStack key={String(keepPast)} ref={ref} defaultActiveIndex={0} peek={260} keepPast={keepPast}>
          <Repanel><button id="list">List</button></Repanel>
          <Repanel><input id="editor" /></Repanel>
        </RepanelStack>
      ));
      window.details = open => flushSync(() => root.render(
        <RepanelStack key="details" activeIndex={open ? 2 : 1} peek={260}>
          <Repanel>Places</Repanel>
          <Repanel>Folder</Repanel>
          {open && <Repanel>Details</Repanel>}
        </RepanelStack>
      ));
      window.dividers = () => flushSync(() => root.render(
        <div style={{ display: 'flex', flexDirection: 'column', height: 100, overflow: 'auto' }}>
          <div style={{ flex: '0 0 120px' }} />
          <NubbinDivider nubbin="up" />
        </div>
      ));
      window.navigate = index => flushSync(() => ref.current.setActiveIndex(index));
      window.addEventListener('pointerdown', e => { window.dragId = e.pointerId; }, true);
    `,
  },
});

const browser = process.env.BROWSER === 'firefox'
  ? await firefox.launch()
  : await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  const page = await browser.newPage({ viewport: { width: 1040, height: 600 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setContent('<style>body { margin: 0 } main {height: 100vh}</style><main></main>');
  await page.addStyleTag({ path: 'dist/index.esm.css' });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  const settle = () => page.evaluate(async () => {
    await new Promise(requestAnimationFrame);
    await Promise.allSettled(document.getAnimations().map(a => a.finished));
  });
  // ResizeObserver may run after the first frame. Wait for the new column
  // layout and its one-frame suppression of resize transitions to finish.
  const layoutReady = width => page.waitForFunction(single =>
    document.querySelector('.repanel').hasAttribute('data-single') === single &&
    !document.querySelector('.repanel__panel[data-no-transition]'), width === 540);
  const front = page.locator('.repanel__panel[data-active]');
  const x = async () => Math.round((await front.boundingBox()).x);

  for (const width of [1040, 540]) {
    await page.setViewportSize({ width, height: 600 });
    for (const keepPast of [false, true]) {
      await page.evaluate(value => window.mount(value), keepPast);
      await layoutReady(width);
      await settle();
      await page.focus('#list');
      // Focusing the editor while it is still to the right of the list
      // used to scroll the whole stack by up to a viewport.
      const start = await page.evaluate(() => {
        const stack = document.querySelector('.repanel');
        const editor = document.querySelector('#editor');
        editor.focus();
        const before = document.activeElement.id;
        window.navigate(1);
        editor.focus();
        const slide = editor.closest('.repanel__panel').getAnimations().map(a => a.transitionProperty);
        return [before, document.activeElement.id, stack.scrollLeft, slide];
      });
      assert.deepEqual(start.slice(0, 3), ['list', 'editor', 0]);
      assert.ok(start[3].includes('transform'), 'a parked panel slides into view');
      assert.ok(!start[3].includes('left'), 'the incoming slot stays fixed');
      if (width === 540 && keepPast) assert.equal(await page.locator('#list').count(), 1);
      await settle();
      const left = width > 768 ? 260 : 20;
      assert.equal(await x(), left);
      if (width === 1040) {
        // A third default snap point must not swallow the first drag.
        await page.mouse.move(left - 5, 580);
        await page.mouse.down();
        await page.mouse.move(left - 75, 580);
        await page.waitForFunction(start => document.querySelector('[data-active]').getBoundingClientRect().left < start, left);
        await page.mouse.up();
        await settle();
        assert.equal(await x(), left);

        const handle = front.getByRole('slider', { name: 'Close panel' });
        await handle.press('ArrowLeft');
        await settle();
        assert.equal(await x(), keepPast ? 80 : 20);
        await handle.press('ArrowRight');
        await settle();
        assert.equal(await x(), left);
      }

      for (const cancel of [true, false]) {
        await page.mouse.move(left - 5, 580);
        await page.mouse.down();
        await page.mouse.move(left + (width - left) * 0.65, 580);
        await page.waitForFunction(start => document.querySelector('[data-active]').getBoundingClientRect().left > start, left);
        assert.equal(await front.locator('#editor').count(), 1);
        const [parent, child] = await page.locator('.repanel__panel').evaluateAll(els => els.map(el => +getComputedStyle(el).zIndex));
        assert.ok(child > parent, 'the departing panel stays above its parent');
        if (cancel) {
          await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointercancel', {
            pointerId: window.dragId, clientX: innerWidth - 20,
          })));
        }
        await page.mouse.up();
        await settle();
        assert.equal(await x(), cancel ? left : 0);
      }
      await page.focus('#list');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => !!document.activeElement.closest('[aria-hidden=true]')), false);
      assert.equal(await page.locator('.repanel').evaluate(el => el.scrollLeft), 0);
      console.log(`PASS width=${width}, keepPast=${keepPast}`);
    }
  }
  // Keep the editor open across a breakpoint. There should be no
  // navigation animation on top of the window resize.
  await page.evaluate(() => window.navigate(1));
  await settle();
  for (const [width, inset] of [[1040, 260], [540, 20]]) {
    await page.setViewportSize({ width, height: 600 });
    await page.waitForFunction(single => document.querySelector('.repanel').hasAttribute('data-single') === single, width === 540);
    assert.equal(await x(), inset);
  }
  // Files, Tasks and Terminal append their inspector on demand. There
  // is no parked element for the browser to transition from in this case.
  for (const width of [540, 1040]) {
    await page.setViewportSize({ width, height: 600 });
    for (const mode of ['full', 'reduced', 'off']) {
      await page.evaluate(value => {
        document.documentElement.dataset.motion = value;
        window.details(false);
      }, mode);
      await layoutReady(width);
      await settle();
      const motion = await page.evaluate(() => {
        window.details(true);
        return document.querySelector('.repanel__panel[data-active]').getAnimations()
          .map(a => a.transitionProperty || a.animationName);
      });
      if (mode === 'full') assert.ok(motion.includes('transform'), 'a new inspector slides from the edge');
      if (mode === 'reduced') assert.deepEqual(motion, ['mochi-fade-open']);
      if (mode === 'off') assert.deepEqual(motion, []);
      await settle();
      assert.equal(await x(), width === 540 ? 40 : 520);
      console.log(`PASS inspector width=${width}, motion=${mode}`);
    }
  }
  // The Tasks inspector scrolls at short heights. Its flex layout must
  // preserve the full depth of the divider even when space runs out.
  await page.evaluate(() => window.dividers());
  const divider = page.locator('.mochi-nubbin-divider');
  const line = await divider.locator('.mochi-nubbin-divider__cap').first().boundingBox();
  const nub = await divider.locator('svg').boundingBox();
  assert.equal(line.y + line.height, nub.y + nub.height);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
