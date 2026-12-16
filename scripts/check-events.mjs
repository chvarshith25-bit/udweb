import { stations } from '../src/sports/stations.js';
import { sportsJourney } from '../src/data/sportsJourney.js';
import { sportsAssets } from '../src/data/sportsAssets.js';
import assert from 'node:assert/strict';
import { events, categories, festival } from '../src/data/events.js';
assert.equal(events.length,23,'All 23 requested events must be present');
assert.equal(new Set(events.map(e=>e.id)).size,events.length,'Unique event IDs');
assert.deepEqual(categories.map(c=>c.id),['sports','cultural']);
assert.deepEqual(categories.map(c=>events.filter(e=>e.category===c.id).length),[9,14]);
assert.equal(events.find(e=>e.id==='real-cricket')?.subgroup,'Gaming & strategy');
assert.equal(events.find(e=>e.id==='cricket')?.category,'sports');
for(const e of events){
 assert.ok(e.title && e.description && categories.some(c=>c.id===e.category));
 assert.equal(e.coordinators.length,2);
 assert.ok(Array.isArray(e.images));
 for(const image of e.images) assert.ok(image.src && image.alt,'Event images need a source and alt text');
 assert.ok(!e.registrationWhatsapp || /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(e.registrationWhatsapp),'WhatsApp destination must be explicit');
}
assert.deepEqual(festival.days.map(d => d.day), [1, 2]);
for (const day of festival.days) assert.deepEqual(day.categories.map(c => c.id), ['sports', 'cultural']);
console.log('PASS: all 23 events, category counts, unique IDs, detail schema, both categories on both days.');

assert.deepEqual(sportsJourney.map(chapter=>chapter.event.title),['Basketball','Football','Volleyball','Table Tennis','Cricket','Badminton','Chess','Carroms','Kabaddi'],'Sports journey must retain the requested order');
for(const chapter of sportsJourney){assert.equal(chapter.event.category,'sports');assert.ok(sportsAssets[chapter.id]);assert.equal(chapter.event.images,sportsAssets[chapter.id].images);}
console.log('PASS: all nine arena chapters in order with centralized sports image mappings.');

assert.deepEqual(stations.map(event => event.title), [
  'Cricket', 'Football', 'Basketball', 'Volleyball', 'Badminton',
  'Table Tennis', 'Kabaddi', 'Chess', 'Carroms',
]);
assert.deepEqual(new Set(stations), new Set(events.filter(event => event.category === 'sports')));
console.log('PASS: ఆట FM has one preset for every sport in the approved tuning order.');
