/**
 * PWA-ikonok előállítása külső függőség nélkül.
 * Kimenet: public/ikonok/ikon-192.png, ikon-512.png, ikon-maszkolhato-512.png, plusz favicon.
 */
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const HATTER = [15, 42, 29];
const LAP = [250, 248, 244];
const PIROS = [178, 43, 43];
const FEKETE = [26, 26, 26];

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(width, height, pixels) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // truecolour
  const raw = Buffer.alloc((width * 3 + 1) * height);
  let p = 0;
  for (let y = 0; y < height; y++) {
    raw[p++] = 0;
    for (let x = 0; x < width; x++) {
      const [r, g, b] = pixels(x, y);
      raw[p++] = r;
      raw[p++] = g;
      raw[p++] = b;
    }
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/** @param {number} meret @param {number} tartalomArany a biztonságos zóna aránya */
function rajzol(meret, tartalomArany) {
  const kozep = meret / 2;
  const skala = meret * tartalomArany;
  const lapW = skala * 0.46;
  const lapH = skala * 0.66;
  const sugar = skala * 0.07;

  return (x, y) => {
    const dx = Math.abs(x + 0.5 - kozep);
    const dy = Math.abs(y + 0.5 - kozep);

    // Lekerekített kártyatest
    const bx = dx - (lapW / 2 - sugar);
    const by = dy - (lapH / 2 - sugar);
    const lapon =
      dx <= lapW / 2 &&
      dy <= lapH / 2 &&
      (bx <= 0 || by <= 0 || bx * bx + by * by <= sugar * sugar);
    if (!lapon) return HATTER;

    // Piros rombusz középen (káró)
    const a = skala * 0.15;
    const b = skala * 0.2;
    if (dx / a + dy / b <= 1) return PIROS;

    // Két apró fekete jel a sarkokban (pikk-utalás)
    const sarokX = lapW / 2 - skala * 0.07;
    const sarokY = lapH / 2 - skala * 0.09;
    const sdx = Math.abs(dx - sarokX);
    const sdy = Math.abs(dy - sarokY);
    if (sdx * sdx + sdy * sdy <= (skala * 0.045) ** 2) return FEKETE;

    return LAP;
  };
}

const ki = join(process.cwd(), 'public', 'ikonok');
mkdirSync(ki, { recursive: true });

const fajlok = [
  ['ikon-192.png', 192, 0.86],
  ['ikon-512.png', 512, 0.86],
  // Maszkolható: a tartalom a 80%-os biztonságos zónán belül marad.
  ['ikon-maszkolhato-512.png', 512, 0.62],
  ['ikon-apple-180.png', 180, 0.86],
];

for (const [nev, meret, arany] of fajlok) {
  writeFileSync(join(ki, nev), png(meret, meret, rajzol(meret, arany)));
  console.log(`${nev} (${meret}x${meret})`);
}
writeFileSync(join(process.cwd(), 'public', 'favicon.png'), png(64, 64, rajzol(64, 0.9)));
console.log('favicon.png (64x64)');
