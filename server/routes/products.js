import { Router } from 'express';

export function productsRouter(db) {
  const router = Router();
  const selectAll = db.prepare(`
    SELECT id, name, category, price_cents AS priceCents, badge, description, specs, image
    FROM products
    ORDER BY id
  `);

  router.get('/', (req, res) => {
    res.json(selectAll.all());
  });

  return router;
}
