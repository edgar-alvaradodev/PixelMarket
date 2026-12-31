import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { openDb } from './db/index.js';
import { seed } from './db/seed.js';

const db = openDb(fileURLToPath(new URL('../pixelmarket.db', import.meta.url)));
seed(db);

const port = process.env.PORT || 3000;
createApp(db).listen(port, () => {
  console.log(`PixelMarket en http://localhost:${port}`);
});
