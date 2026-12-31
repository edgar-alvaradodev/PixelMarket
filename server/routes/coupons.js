import { Router } from 'express';

export function findCoupon(db, code) {
  if (typeof code !== 'string') return null;

  const coupon = db
    .prepare('SELECT code, percent FROM coupons WHERE code = ? AND active = 1')
    .get(code.trim().toUpperCase());

  return coupon ?? null;
}

export function couponsRouter(db) {
  const router = Router();

  router.post('/validate', (req, res) => {
    const coupon = findCoupon(db, req.body?.code);

    if (!coupon) {
      return res.status(400).json({ error: 'Código de cupón inválido o expirado.' });
    }

    res.json(coupon);
  });

  return router;
}
