import assert from 'node:assert/strict';
import fs from 'node:fs';
import {cardCropRect} from '../librarian/deck-crop.js';

const source = JSON.parse(fs.readFileSync(new URL('../../../media/kfb/index.json', import.meta.url)));
const deck = source.decks.find(row => row.packId === 'platos_kayfabe_dungeon_crawler');
assert(deck);
assert.deepEqual(deck.cardGrid.pages['9'], {gridCols: 4, gridRows: 1});

const page = {width: 1200, height: 800};
const first = cardCropRect(page.width, page.height, 0, undefined, deck.cardGrid.pages['9']);
const last = cardCropRect(page.width, page.height, 3, undefined, deck.cardGrid.pages['9']);
assert.equal(first.sy, 0);
assert.equal(first.sh, page.height);
assert.equal(last.sy, 0);
assert.equal(last.sh, page.height);
assert(last.sx >= page.width * 0.7);
assert.equal(last.sx + last.sw, page.width);

const standard = cardCropRect(page.width, page.height, 2);
assert.equal(standard.sy, page.height / 2);
assert.equal(standard.sh, page.height / 2);
console.log('PASS Dungeon Crawler 1×4 page and standard 2×2 crop');
