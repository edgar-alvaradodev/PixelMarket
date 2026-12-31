import express from 'express';
import { fileURLToPath } from 'node:url';
import { productsRouter } from './routes/products.js';
import { couponsRouter } from './routes/coupons.js';

const publicDir = fileURLToPath(new URL('../public', import.meta.url));

export function createApp(db) {
  const app = express();

  app.use(express.json());
  app.use('/api/products', productsRouter(db));
  app.use('/api/coupons', couponsRouter(db));
  app.use(express.static(publicDir));

  return app;
}
