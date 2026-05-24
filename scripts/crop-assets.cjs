/*
 * Recorta regiones de la imagen de referencia (public/assets/reference.png)
 * y las guarda como PNG individuales en public/assets/.
 *
 * Coordenadas calibradas sobre el tamaño real 1448 x 1086 de la imagen.
 *
 * Ejecutar: node scripts/crop-assets.cjs
 */
const sharp = require('sharp')
const path = require('path')
const fs = require('fs')

const SRC = path.join(__dirname, '..', 'public', 'assets', 'reference.png')
const OUT = path.join(__dirname, '..', 'public', 'assets')

// Recortes simples
const REGIONS = {
  // ---------- LOGO completo (óvalo + HNOS + cinta + verduras) ----------
  'logo.png': { left: 12, top: 0, width: 258, height: 188 },

  // ---------- PRODUCTOS fila 1 (x centrado individualmente por card) ----
  // y: bottle 565..655 (badge..560 / nombre 670+)
  'p-salsa-picante.png': { left: 110, top: 570, width: 100, height:  88 },
  'p-aji-aceite.png':    { left: 355, top: 570, width: 130, height:  88 },
  'p-morrones.png':      { left: 620, top: 570, width: 140, height:  88 },
  'p-ajies-kitucho.png': { left: 870, top: 570, width: 140, height:  88 },

  // ---------- PRODUCTOS fila 2 ----
  // y: bottle 795..878 (badge..795 / nombre 895+)
  'p-salsa-kitucho.png': { left:  95, top: 790, width: 115, height:  88 },
  'p-berenjenas.png':    { left: 345, top: 790, width: 140, height:  88 },
  'p-aji-vinagre.png':   { left: 620, top: 790, width: 135, height:  88 },
  'p-condimento.png':    { left: 890, top: 790, width:  95, height:  88 },

  // ---------- MINIATURAS CARRITO ----------
  'cart-aji-aceite.png':    { left: 1124, top: 205, width: 64, height: 80 },
  'cart-berenjenas.png':    { left: 1124, top: 328, width: 64, height: 80 },
  'cart-salsa-picante.png': { left: 1124, top: 452, width: 64, height: 80 },
}

async function cropSimple() {
  for (const [name, r] of Object.entries(REGIONS)) {
    const dest = path.join(OUT, name)
    await sharp(SRC).extract(r).png().toFile(dest)
    console.log('  ✓', name, `(${r.width}x${r.height})`)
  }
}

// El hero se recorta aparte y se enmascara la zona del logo para evitar
// que quede "duplicado" al protruir el logo del header encima.
async function cropHero() {
  const heroBox = { left: 18, top: 92, width: 1055, height: 340 }
  // Zona del logo DENTRO del hero que vamos a tapar con azul marino.
  // (El logo real se renderiza desde el header)
  // El ancho se ajusta al bounding box exacto del logo embebido en el hero
  // original, para que el logo protruido del header lo tape sin dejar una
  // franja azul a su derecha.
  const maskWidth = 240
  const maskHeight = 96
  const navyOverlay = await sharp({
    create: {
      width: maskWidth,
      height: maskHeight,
      channels: 4,
      background: { r: 15, g: 46, b: 110, alpha: 1 }, // brand-navy
    },
  })
    .png()
    .toBuffer()

  const dest = path.join(OUT, 'hero-full.png')
  await sharp(SRC)
    .extract(heroBox)
    .composite([{ input: navyOverlay, left: 0, top: 0 }])
    .png()
    .toFile(dest)
  console.log('  ✓ hero-full.png (mask navy top-left)')
}

async function cleanup() {
  const trash = [
    '_logo_zone.png', '_card1.png', '_card5.png', '_card1full.png', '_card5full.png',
    '_rowA.png', '_rowB.png', '_strip1.png', '_strip2.png',
    '_verify1.png', '_verify2.png',
    '_card2.png', '_card3.png', '_card4.png',
    '_r1c1.png', '_r2c1.png', '_r2c2.png', '_r2c3.png', '_r2c4.png',
  ]
  for (const f of trash) {
    const p = path.join(OUT, f)
    if (fs.existsSync(p)) fs.unlinkSync(p)
  }
}

async function run() {
  if (!fs.existsSync(SRC)) {
    console.error('No existe', SRC)
    process.exit(1)
  }
  const meta = await sharp(SRC).metadata()
  console.log('Origen:', meta.width, 'x', meta.height)
  await cropSimple()
  await cropHero()
  await cleanup()
  console.log('Listo.')
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
