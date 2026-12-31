import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { openDb } from '../server/db/index.js';
import { seed } from '../server/db/seed.js';
import { createApp } from '../server/app.js';

function validate(code) {
  const db = openDb(':memory:');
  seed(db);
  return request(createApp(db)).post('/api/coupons/validate').send({ code });
}

test('acepta un cupón válido aunque tenga espacios o minúsculas', async () => {
  const res = await validate(' pixel20 ');

  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { code: 'PIXEL20', percent: 20 });
});

test('rechaza cupones inexistentes, vacíos o que no son texto', async () => {
  for (const code of ['NOPE', '', 123]) {
    const res = await validate(code);

    assert.equal(res.status, 400);
    assert.equal(res.body.error, 'Código de cupón inválido o expirado.');
  }
});
