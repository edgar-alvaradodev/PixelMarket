// Datos iniciales. Los precios están en centavos.
const products = [
  {
    id: 1,
    name: 'Teclado Mecánico RGB 75%',
    category: 'perifericos',
    priceCents: 149900,
    badge: 'Más vendido',
    description: 'Switches táctiles lubricados de fábrica, estructura de aluminio y retroiluminación personalizable.',
    specs: 'Conexión Tri-Mode (Bluetooth 5.0, 2.4GHz, USB-C), batería de 4000mAh, keycaps PBT.',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    name: 'Ratón Inalámbrico Pro 58g',
    category: 'perifericos',
    priceCents: 115000,
    badge: 'Ultra ligero',
    description: 'Sensor óptico de 26,000 DPI, baja latencia inalámbrica y batería de hasta 70 horas.',
    specs: 'Switches ópticos en clics principales, tasa de sondeo de 1000Hz nativa, diseño ergonómico simétrico.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    name: 'Audífonos Estudio & Gaming',
    category: 'audio',
    priceCents: 189000,
    badge: 'Nuevo',
    description: 'Drivers de neodimio de 50mm, almohadillas de espuma viscoelástica y sonido espacial envolvente.',
    specs: 'Micrófono omnidireccional desmontable con cancelación de ruido pasiva, impedancia de 32 Ohms.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    name: 'Micrófono Condensador Studio',
    category: 'audio',
    priceCents: 132000,
    badge: 'Streaming',
    description: 'Patrón cardioide de alta claridad con filtro antipop integrado y control de ganancia físico.',
    specs: 'Resolución de grabación 24-bit/96kHz, conexión USB Plug & Play directa sin drivers adicionales.',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    name: 'Deskmat Topográfico XXL',
    category: 'accesorios',
    priceCents: 42000,
    badge: null,
    description: 'Superficie microtexturizada de control (900x400mm) con bordes cosidos antidesgaste.',
    specs: 'Base de caucho natural adherente antideslizante, resistente a salpicaduras de líquidos.',
    image: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    name: 'Lámpara Barra para Monitor',
    category: 'accesorios',
    priceCents: 78000,
    badge: 'Ergonomía',
    description: 'Iluminación asimétrica sin reflejos en pantalla con ajuste táctil de temperatura de color.',
    specs: 'Alimentación USB tipo C, control remoto inalámbrico incluido, 3 modos de luz ambiental.',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 7,
    name: 'Luces neon RGB',
    category: 'accesorios',
    priceCents: 40000,
    badge: null,
    description: 'Iluminación LED diseñadas para simular el aspecto continuo',
    specs: 'LED RGB (Rojo, Verde y Azul), capaz de generar una amplia gama de colores, tonos sólidos y efectos dinámicos (cambio de color, parpadeo, desvanecimiento o modo musical)',
    image: 'https://m.media-amazon.com/images/I/71Eqf87E1bL._AC_UF894,1000_QL80_.jpg'
  }
];

const coupons = [
  { code: 'FREELANCE10', percent: 10 },
  { code: 'PIXEL20', percent: 20 }
];

export function seed(db) {
  const addProduct = db.prepare(`
    INSERT OR IGNORE INTO products (id, name, category, price_cents, badge, description, specs, image)
    VALUES (@id, @name, @category, @priceCents, @badge, @description, @specs, @image)
  `);
  const addCoupon = db.prepare(
    'INSERT OR IGNORE INTO coupons (code, percent) VALUES (@code, @percent)'
  );

   db.exec('BEGIN');
  try {
    products.forEach(product => addProduct.run(product));
    coupons.forEach(coupon => addCoupon.run(coupon));
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
