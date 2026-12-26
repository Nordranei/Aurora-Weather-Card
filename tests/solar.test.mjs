import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { sourceForVm } from './source-harness.cjs';

function fixture(iso) {
  const classes = {};
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [iso])); }
  }
  vm.runInNewContext(sourceForVm(), { Date: Clock, Intl, console, window: {}, LitElement: class {},
    css: () => '', customElements: { get: k => classes[k], define: (k,c) => classes[k]=c } });
  const card = new classes['aurora-weather-card']();
  card.hass = { language:'nb', states: {
    'sun.sun': { attributes: { next_rising:'2026-12-26T08:45Z', next_setting:'2026-12-26T14:35Z' } },
    'weather.bergen': { state:'cloudy', attributes:{ latitude:60.39, longitude:5.32 } }
  }};
  card.setConfig({ entity:'weather.bergen', latitude:69.6492, longitude:18.9553, time_zone:'Europe/Oslo' });
  card.graphData = () => [];
  return card;
}

test('Tromso in winter never borrows Bergen solar events', () => {
  const card=fixture('2026-12-26T11:00Z');
  const info=card._expandedInfoData();
  assert.equal(info.sunrise,'–');
  assert.equal(info.sunset,'–');
  assert.equal(info.solarStatus,'Mørketid');
  assert.match(card.atmosphereClass(), / night$/);
});
test('Tromso direct forecast has midnight sun at local midnight', () => {
  const card=fixture('2026-06-20T22:00Z');
  card.setConfig({...card.config,weather_source:'open_meteo'});
  assert.equal(card._expandedInfoData().solarStatus,'Midnattssol');
  assert.match(card.atmosphereClass(), / day$/);
});
test('ordinary days retain both events and use the selected local date', () => {
  const card=fixture('2026-03-19T23:30Z');
  const info=card._expandedInfoData();
  assert.match(info.sunrise,/^0[45]:/);
  assert.match(info.sunset,/^1[78]:/);
  assert.match(card.atmosphereClass(), / night$/);
});

test('a day with sunrise only does not borrow sunset from home', () => {
  const card=fixture('2026-05-16T12:00Z');
  const info=card._expandedInfoData();
  assert.match(info.sunrise,/^01:/);
  assert.equal(info.sunset,'–');
  assert.equal(info.solarStatus,null);
});
test('missing coordinates still allow the Home Assistant sun entity', () => {
  const card=fixture('2026-12-26T11:00Z');
  card.setConfig({entity:'weather.home', time_zone:'Europe/Oslo'});
  const info=card._expandedInfoData();
  assert.equal(info.sunrise,'09:45');
  assert.equal(info.sunset,'15:35');
});
