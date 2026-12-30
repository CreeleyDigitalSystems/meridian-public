import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { browserCity } from '../apps/world-service/src/demo/browser-city.ts';
import { openSyntheticWorld } from '../apps/world-service/src/demo/engine.ts';
import { applyPublicEvent, validatePublicSnapshot } from '../packages/world-schema/src/public-world.ts';
import { districtParts } from '../packages/visual-world/src/city-kit.tsx';

test('each tab opens an independent city and replays the same minutes as the local demo', async () => {
  mkdirSync('.test-data', {recursive: true});
  const directory = mkdtempSync(join('.test-data', 'tab-'));
  let saved;
  try {
    saved = openSyntheticWorld(directory);
    const city = await browserCity();
    const other = await browserCity();
    let prior = await validatePublicSnapshot(city.current());
    assert.notEqual(other.current().streamId, prior.streamId);
    assert.equal(prior.revision, saved.publicSnapshot().revision);
    for (let i = 1; i <= 25; i++) {
      saved.advance(1);
      const pending = city.tick();
      if (i === 1) await assert.rejects(city.tick(), /in progress/);
      prior = await applyPublicEvent(prior, await pending);
      assert.deepEqual(prior, city.current());
      assert.equal(prior.minute, i);
      assert.equal(prior.revision, saved.publicSnapshot().revision);
    }
    assert.equal(other.current().minute, 0);
    const history = city.history();
    assert.equal(history.streamId, prior.streamId);
    assert.equal(history.asOfCursor, prior.cursor);
    assert.equal(history.events[0].revision, prior.revision);
    assert.deepEqual(history.events.map(e => e.cursor), Array.from({length: 20}, (_, i) => prior.cursor - i));
  } finally {
    saved?.close();
    rmSync(directory, {recursive: true, force: true});
  }
});

test('the district hides only the selected building when entering it', () => {
  const outside = districtParts();
  const inside = districtParts('home-01');
  assert.equal(outside.roofs.length, 48);
  assert.equal(inside.roofs.length, 47);
  for (const key of ['stone', 'windows']) assert.ok(inside[key].length < outside[key].length);
});
