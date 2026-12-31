import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { openDb } from '../server/db/index.js';
import { seed } from '../server/db/seed.js';
import { createApp } from '../server/app.js';

test('GET /api/products devuelve el catálogo sin duplicarlo', async () => {
  const db = openDb(':memory:');
  seed(db);
  seed(db);

  const res = await request(createApp(db)).get('/api/products');

  assert.equal(res.status, 200);
  assert.equal(res.body.length, 7);
  assert.equal(res.body.find(p => p.id === 1).priceCents, 149900);
});
