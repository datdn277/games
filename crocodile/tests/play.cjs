const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const assert = require('node:assert/strict');

async function check() {
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
  try {
    const errors = [];
    const page = await browser.newPage({ viewport: { width: 1024, height: 768 }, reducedMotion: 'reduce' });
    page.on('pageerror', (e) => errors.push(e));
    page.on('requestfailed', (r) => errors.push(r.url()));
    const url = process.argv[2] || pathToFileURL(resolve(__dirname, '../index.html')).href;
    await page.goto(url);
    await page.waitForFunction(
      () => typeof draw === 'function' && document.querySelector('canvas').width > 300,
      undefined,
      { timeout: 12000 },
    );
    console.log('WebGL OK', url);
    await page.click('#help');
    await page.click('#play');
    await page.click('#sound');
    assert.equal(await page.getAttribute('#sound', 'aria-pressed'), 'false');
    await page.click('#right');
    await page.waitForFunction(() => document.querySelectorAll('.extra').length === 2);
    assert.equal(await page.locator('.lit').count(), 0);
    await page.waitForFunction(() => phase === 'playing');
    const swam = new Set();
    for (let stage = 0; stage < 3; stage++) {
      const sides = [];
      assert.equal(await page.textContent('#level'), 'Màn ' + (stage + 1));
      for (let round = 0; round < 5; round++) {
        const counts = await page.locator('.school').evaluateAll((buttons) =>
          buttons.map((b) => {
            const count = b.querySelectorAll('.fish').length;
            if (count !== Number(b.querySelector('strong').textContent)) throw new Error('Sai số cá');
            return count;
          }),
        );
        assert(counts.every((n) => n >= 1 && n <= [5, 7, 10][stage]));
        const side = Math.sign(counts[1] - counts[0]);
        sides.push(side);
        const animate = side && !swam.has(side);
        if (animate) {
          await page.setViewportSize(side < 0 ? { width: 1024, height: 768 } : { width: 390, height: 844 });
          await page.emulateMedia({ reducedMotion: 'no-preference' });
          await page.evaluate(() => {
            window.strokes = [];
            function sample() {
              if (hunt) {
                const start = mascot.getBoundingClientRect(),
                  moving = swimmer.getBoundingClientRect();
                strokes.push({
                  time: hunt.elapsed,
                  dx: moving.left + moving.width / 2 - start.left - start.width / 2,
                  dy: moving.top + moving.height / 2 - start.top - start.height / 2,
                  open: openAmount,
                  fish: !hunt.prey.hidden,
                  bit: hunt.bit,
                  spray: !document.querySelector('#splash').hidden,
                  group: hunt.fish.closest('button').id,
                });
              }
              if (phase !== 'ready') requestAnimationFrame(sample);
            }
            requestAnimationFrame(sample);
          });
        }
        if (side && round === 0) {
          const { x, y, width, height } = await page.locator('#mascot').boundingBox();
          await page.mouse.move(x + width / 2, y + height / 2);
          await page.mouse.down();
          await page.mouse.move(x + width / 2 + 120 * side, y + height / 2, { steps: 3 });
          await page.mouse.up();
        } else if (side && round === 1) {
          await page.click(side < 0 ? '#left' : '#right');
        } else if (round === 2) {
          await page.keyboard.press(['ArrowLeft', '=', 'ArrowRight'][side + 1]);
        } else {
          await page.click('[data-turn="' + side + '"]');
        }
        await page.waitForSelector('#next', { timeout: animate ? 30000 : 5000 });
        if (animate) {
          const strokes = await page.evaluate(() => window.strokes);
          assert(strokes.some((s) => s.time > 650 && s.time < 1100 && s.open < 0.08));
          const contact = strokes.find((s) => s.time >= 1530 && s.open > 0.95 && s.fish);
          assert.ok(contact);
          assert.equal(contact.group, side < 0 ? 'left' : 'right');
          if (side < 0) assert(contact.dx < -70);
          else assert(contact.dy < -65);
          assert(strokes.some((s) => s.bit && s.spray && !s.fish && s.open < 0.08));
          assert(strokes.every((s) => s.time >= 1750 || !s.spray));
          assert.equal(await page.isVisible('#splash'), false);
          assert.equal(await page.locator('.catch,.hunting').count(), 0);
          assert(
            await page
              .locator('.fish')
              .evaluateAll((fish) => fish.every((f) => getComputedStyle(f).opacity === '1')),
          );
          await page.emulateMedia({ reducedMotion: 'reduce' });
          swam.add(side);
          console.log('Swim, bite and return OK', contact.group);
        }
        const expected = counts[0] + ' ' + ['>', '=', '<'][side + 1] + ' ' + counts[1];
        assert.equal(await page.textContent('output'), expected);
        assert.equal(await page.locator('#stars .lit').count(), round + 1);
        assert.equal(await page.locator('#mascot.show').count(), 1);
        assert.equal(await page.isVisible('#splash'), false);
        assert.equal(await page.locator('#mascot.equal').count(), Number(!side));
        assert.equal(await page.locator('#mascot.toLeft').count(), Number(side < 0));
        await page.click('#next');
      }
      assert.deepEqual(sides.sort(), [-1, -1, 0, 1, 1]);
      await page.click('#advance');
      console.log('OK', stage + 1);
    }
    assert.equal(await page.textContent('#level'), 'Màn 1');
    assert.equal(await page.locator('.lit').count(), 0);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
check().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
