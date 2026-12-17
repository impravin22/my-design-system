import { writeFileSync } from "node:fs";

function bmp32(size, paint) {
  const header = Buffer.alloc(40);
  header.writeUInt32LE(40, 0);
  header.writeInt32LE(size, 4);
  header.writeInt32LE(size * 2, 8);
  header.writeUInt16LE(1, 12);
  header.writeUInt16LE(32, 14);
  const xor = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const [r, g, b, a] = paint(x, y, size);
      const offset = ((size - 1 - y) * size + x) * 4;
      xor[offset] = b;
      xor[offset + 1] = g;
      xor[offset + 2] = r;
      xor[offset + 3] = a;
    }
  }
  const and = Buffer.alloc(size * Math.ceil((size * 1) / 32) * 4);
  return Buffer.concat([header, xor, and]);
}

function icon(size) {
  return bmp32(size, (x, y, s) => {
    const nx = (x + 0.5) / s;
    const ny = (y + 0.5) / s;
    const inBubble = (nx - 0.62) ** 2 + (ny - 0.4) ** 2 < 0.07;
    const inSmall = (nx - 0.38) ** 2 + (ny - 0.62) ** 2 < 0.03;
    if (inBubble || inSmall) return [255, 248, 241, 255];
    return [200, 107, 60, 255];
  });
}

function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + images.length * 16;
  const blobs = images.map((image) => {
    const entry = Buffer.alloc(16);
    entry[0] = image.size === 256 ? 0 : image.size;
    entry[1] = image.size === 256 ? 0 : image.size;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(image.data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += image.data.length;
    entries.push(entry);
    return image.data;
  });
  return Buffer.concat([header, ...entries, ...blobs]);
}

const file = ico([
  { size: 16, data: icon(16) },
  { size: 32, data: icon(32) },
]);

writeFileSync(new URL("../apps/docs/app/favicon.ico", import.meta.url), file);
console.log("Wrote apps/docs/app/favicon.ico");
