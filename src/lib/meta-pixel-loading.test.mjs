import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const root = readFileSync(new URL('../routes/__root.tsx', import.meta.url), 'utf8');
const script = root.match(/children: `([^`]*fbq\('init'[^`]*)`/)?.[1];
assert.ok(script, 'Pixel bootstrap must exist');

function simulate(readyState) {
  const listeners = new Map();
  const appended = [];
  const context = {
    document: {
      readyState,
      addEventListener: (name, handler) => listeners.set(name, handler),
      createElement: () => ({}),
      head: { appendChild: (element) => appended.push(element) },
    },
  };
  context.window = context;
  runInNewContext(script, context);
  return { context, listeners, appended };
}

test('Pixel starts on HTML readiness without waiting for media or interaction', () => {
  const { context, listeners, appended } = simulate('loading');
  assert.equal(appended.length, 0);
  const ready = listeners.get('DOMContentLoaded');
  assert.equal(typeof ready, 'function');
  ready();
  ready();
  assert.equal(appended.length, 1);
  assert.equal(appended[0].async, true);
  assert.equal(appended[0].src, 'https://connect.facebook.net/en_US/fbevents.js');
  assert.equal(context.fbq.queue.filter((event) => event[1] === 'PageView').length, 1);
});

test('Pixel starts immediately if HTML is already ready and preserves checkout events', () => {
  const { context, appended } = simulate('interactive');
  assert.equal(appended.length, 1);
  context.fbq('track', 'InitiateCheckout', { value: 10, currency: 'BRL' });
  const checkout = context.fbq.queue.find((event) => event[1] === 'InitiateCheckout');
  assert.equal(checkout?.[2].value, 10);
  assert.equal(checkout?.[2].currency, 'BRL');
});