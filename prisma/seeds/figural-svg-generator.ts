import fs from 'node:fs';
import path from 'node:path';

export interface FiguralQuestionSpec {
  pack: 1 | 2 | 3 | 4;
  orderNumber: number; // 56..65
  subTopic: 'Penalaran Matriks' | 'Serial Gambar' | 'Analogi Gambar';
  text: string;
  imageUrl: string;
  explanation: string;
  options: Array<{
    key: 'A' | 'B' | 'C' | 'D' | 'E';
    text: string;
    imageUrl: string;
    score: number;
  }>;
}

export type ShapeKind = 'circle' | 'triangle' | 'square' | 'diamond' | 'pentagon' | 'hexagon' | 'star' | 'cross';
export type FillKind = 'solid' | 'outline' | 'striped';

export interface CellGlyph {
  shape: ShapeKind;
  fill?: FillKind;
  rotate?: number; // degrees
  dots?: number; // 0..4 corner or inner dots
  innerShape?: ShapeKind | null;
  innerFill?: FillKind;
  arrowDeg?: number | null; // optional directional arrow
  bars?: number; // 1..4 vertical/horizontal bars
  quadrant?: number; // 0..3 highlighted quadrant
}

const INK = '#191713';
const PAPER = '#fbf8f0';
const ACCENT = '#c4402a';
const SLATE = '#23415c';
const LINE = '#b9ac91';

function defsBlock(idPrefix: string): string {
  return `<defs>
    <pattern id="${idPrefix}-stripe" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="${PAPER}" />
      <line x1="0" y1="0" x2="0" y2="6" stroke="${INK}" stroke-width="2.2" />
    </pattern>
  </defs>`;
}

function getFillAttr(fill: FillKind | undefined, idPrefix: string): string {
  if (fill === 'solid') return INK;
  if (fill === 'striped') return `url(#${idPrefix}-stripe)`;
  return PAPER;
}

function polygonPoints(cx: number, cy: number, r: number, sides: number, offsetDeg = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const rad = ((offsetDeg + (360 / sides) * i) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function starPoints(cx: number, cy: number, outerR: number, innerR: number, points = 4): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const rad = ((-90 + (180 / points) * i) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function drawShape(
  shape: ShapeKind,
  cx: number,
  cy: number,
  r: number,
  fill: FillKind | undefined,
  idPrefix: string,
  stroke = INK,
  strokeWidth = 2.6
): string {
  const fillAttr = getFillAttr(fill, idPrefix);
  switch (shape) {
    case 'circle':
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case 'triangle':
      return `<polygon points="${polygonPoints(cx, cy + 2, r, 3, -90)}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />`;
    case 'square':
      return `<rect x="${(cx - r * 0.85).toFixed(1)}" y="${(cy - r * 0.85).toFixed(1)}" width="${(r * 1.7).toFixed(1)}" height="${(r * 1.7).toFixed(1)}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${strokeWidth}" />`;
    case 'diamond':
      return `<polygon points="${polygonPoints(cx, cy, r, 4, -90)}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />`;
    case 'pentagon':
      return `<polygon points="${polygonPoints(cx, cy + 1, r, 5, -90)}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />`;
    case 'hexagon':
      return `<polygon points="${polygonPoints(cx, cy, r, 6, -90)}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />`;
    case 'star':
      return `<polygon points="${starPoints(cx, cy, r, r * 0.42, 4)}" fill="${fillAttr}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />`;
    case 'cross': {
      const w = r * 0.36;
      const l = r * 0.9;
      return `<path d="M ${cx - w} ${cy - l} H ${cx + w} V ${cy - w} H ${cx + l} V ${cy + w} H ${cx + w} V ${cy + l} H ${cx - w} V ${cy + w} H ${cx - l} V ${cy - w} H ${cx - w} Z" fill="${fillAttr}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />`;
    }
  }
}

function drawGlyph(glyph: CellGlyph, cx: number, cy: number, size: number, idPrefix: string): string {
  const rot = glyph.rotate ?? 0;
  const r = size * 0.34;
  let inner = '';

  // Optional 2x2 quadrant grid background
  if (typeof glyph.quadrant === 'number') {
    const q = glyph.quadrant % 4;
    const half = size * 0.34;
    const qx = q === 0 || q === 3 ? cx - half : cx;
    const qy = q === 0 || q === 1 ? cy - half : cy;
    inner += `<rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}" fill="${PAPER}" stroke="${INK}" stroke-width="2" />`;
    inner += `<rect x="${qx}" y="${qy}" width="${half}" height="${half}" fill="${ACCENT}" />`;
    inner += `<line x1="${cx}" y1="${cy - half}" x2="${cx}" y2="${cy + half}" stroke="${INK}" stroke-width="1.8" />`;
    inner += `<line x1="${cx - half}" y1="${cy}" x2="${cx + half}" y2="${cy}" stroke="${INK}" stroke-width="1.8" />`;
  } else {
    inner += drawShape(glyph.shape, cx, cy, r, glyph.fill ?? 'outline', idPrefix);
  }

  if (glyph.innerShape) {
    const innerStroke = glyph.fill === 'solid' && glyph.innerFill === 'outline' ? PAPER : INK;
    inner += drawShape(
      glyph.innerShape,
      cx,
      cy,
      r * 0.48,
      glyph.innerFill ?? 'outline',
      idPrefix,
      innerStroke,
      2.2
    );
  }

  if (typeof glyph.arrowDeg === 'number') {
    const len = size * 0.28;
    const rad = ((glyph.arrowDeg - 90) * Math.PI) / 180;
    const x2 = cx + len * Math.cos(rad);
    const y2 = cy + len * Math.sin(rad);
    const head1 = ((glyph.arrowDeg - 90 + 145) * Math.PI) / 180;
    const head2 = ((glyph.arrowDeg - 90 - 145) * Math.PI) / 180;
    const hl = 8;
    inner += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${ACCENT}" stroke-width="3" stroke-linecap="round" />`;
    inner += `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${(x2 + hl * Math.cos(head1)).toFixed(1)},${(y2 + hl * Math.sin(head1)).toFixed(1)} ${(x2 + hl * Math.cos(head2)).toFixed(1)},${(y2 + hl * Math.sin(head2)).toFixed(1)}" fill="${ACCENT}" />`;
    inner += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${INK}" />`;
  }

  if (typeof glyph.dots === 'number' && glyph.dots > 0) {
    const dotPos: Array<[number, number]> = [
      [cx - size * 0.32, cy - size * 0.32],
      [cx + size * 0.32, cy - size * 0.32],
      [cx + size * 0.32, cy + size * 0.32],
      [cx - size * 0.32, cy + size * 0.32],
    ];
    for (let i = 0; i < Math.min(glyph.dots, 4); i++) {
      const [dx, dy] = dotPos[i];
      inner += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4.2" fill="${ACCENT}" stroke="${INK}" stroke-width="1.2" />`;
    }
  }

  if (typeof glyph.bars === 'number' && glyph.bars > 0) {
    const count = glyph.bars;
    const spacing = 8;
    const startX = cx - ((count - 1) * spacing) / 2;
    for (let i = 0; i < count; i++) {
      const bx = startX + i * spacing;
      inner += `<line x1="${bx.toFixed(1)}" y1="${cy - 13}" x2="${bx.toFixed(1)}" y2="${cy + 13}" stroke="${SLATE}" stroke-width="3" stroke-linecap="round" />`;
    }
  }

  if (rot !== 0) {
    return `<g transform="rotate(${rot} ${cx} ${cy})">${inner}</g>`;
  }
  return inner;
}

export function renderMatrixStemSvg(cells: Array<CellGlyph | null>, idPrefix: string): string {
  // 3x3 matrix, cell[8] is null => '?'
  const cellSize = 96;
  const gap = 8;
  const pad = 14;
  const width = pad * 2 + cellSize * 3 + gap * 2;
  const height = width;

  let body = `<rect width="${width}" height="${height}" fill="${PAPER}" stroke="${INK}" stroke-width="2.5" />`;
  for (let i = 0; i < 9; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const x = pad + col * (cellSize + gap);
    const y = pad + row * (cellSize + gap);
    const cell = cells[i];

    body += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="#ffffff" stroke="${cell ? LINE : ACCENT}" stroke-width="${cell ? 1.8 : 2.5}" ${cell ? '' : 'stroke-dasharray="5 4"'} />`;
    if (cell) {
      body += drawGlyph(cell, x + cellSize / 2, y + cellSize / 2, cellSize, idPrefix);
    } else {
      body += `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 12}" text-anchor="middle" font-family="Georgia, serif" font-size="38" font-weight="bold" fill="${ACCENT}">?</text>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${defsBlock(idPrefix)}${body}</svg>`;
}

export function renderSerialStemSvg(frames: CellGlyph[], idPrefix: string): string {
  // 4 frames + 1 '?' frame horizontally
  const cellSize = 84;
  const gap = 10;
  const pad = 14;
  const width = pad * 2 + cellSize * 5 + gap * 4;
  const height = pad * 2 + cellSize;

  let body = `<rect width="${width}" height="${height}" fill="${PAPER}" stroke="${INK}" stroke-width="2.5" />`;
  for (let i = 0; i < 5; i++) {
    const x = pad + i * (cellSize + gap);
    const y = pad;
    const isMissing = i === 4;
    body += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="#ffffff" stroke="${isMissing ? ACCENT : LINE}" stroke-width="${isMissing ? 2.5 : 1.8}" ${isMissing ? 'stroke-dasharray="5 4"' : ''} />`;
    body += `<text x="${x + 7}" y="${y + 13}" font-family="monospace" font-size="9" fill="#7a7365">${i + 1}</text>`;
    if (!isMissing) {
      body += drawGlyph(frames[i], x + cellSize / 2, y + cellSize / 2 + 2, cellSize, idPrefix);
    } else {
      body += `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 12}" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="bold" fill="${ACCENT}">?</text>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${defsBlock(idPrefix)}${body}</svg>`;
}

export function renderAnalogyStemSvg(a: CellGlyph, b: CellGlyph, c: CellGlyph, idPrefix: string): string {
  // [A] -> [B]   ::   [C] -> [?]
  const cellSize = 86;
  const pad = 14;
  const arrowW = 28;
  const sepW = 24;
  const width = pad * 2 + cellSize * 4 + arrowW * 2 + sepW;
  const height = pad * 2 + cellSize;

  const positions = [
    pad,
    pad + cellSize + arrowW,
    pad + cellSize * 2 + arrowW + sepW,
    pad + cellSize * 3 + arrowW * 2 + sepW,
  ];
  const glyphs: Array<CellGlyph | null> = [a, b, c, null];

  let body = `<rect width="${width}" height="${height}" fill="${PAPER}" stroke="${INK}" stroke-width="2.5" />`;
  for (let i = 0; i < 4; i++) {
    const x = positions[i];
    const y = pad;
    const g = glyphs[i];
    body += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="#ffffff" stroke="${g ? LINE : ACCENT}" stroke-width="${g ? 1.8 : 2.5}" ${g ? '' : 'stroke-dasharray="5 4"'} />`;
    if (g) {
      body += drawGlyph(g, x + cellSize / 2, y + cellSize / 2, cellSize, idPrefix);
    } else {
      body += `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 12}" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="bold" fill="${ACCENT}">?</text>`;
    }
  }

  // Arrows & "::" separator
  const midY = height / 2 + 5;
  body += `<text x="${positions[0] + cellSize + arrowW / 2}" y="${midY}" text-anchor="middle" font-family="monospace" font-size="18" font-weight="bold" fill="${INK}">→</text>`;
  body += `<text x="${positions[1] + cellSize + sepW / 2}" y="${midY}" text-anchor="middle" font-family="monospace" font-size="16" font-weight="bold" fill="${ACCENT}">::</text>`;
  body += `<text x="${positions[2] + cellSize + arrowW / 2}" y="${midY}" text-anchor="middle" font-family="monospace" font-size="18" font-weight="bold" fill="${INK}">→</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${defsBlock(idPrefix)}${body}</svg>`;
}

export function renderOptionSvg(glyph: CellGlyph, idPrefix: string): string {
  const size = 96;
  const body = `<rect width="${size}" height="${size}" fill="#ffffff" stroke="${INK}" stroke-width="2" />` +
    drawGlyph(glyph, size / 2, size / 2, size, idPrefix);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${defsBlock(idPrefix)}${body}</svg>`;
}

interface PuzzleDefinition {
  pack: 1 | 2 | 3 | 4;
  orderNumber: number;
  subTopic: 'Penalaran Matriks' | 'Serial Gambar' | 'Analogi Gambar';
  prompt: string;
  renderStem: (idPrefix: string) => string;
  options: Array<{
    key: 'A' | 'B' | 'C' | 'D' | 'E';
    label: string;
    glyph: CellGlyph;
  }>;
  correctKey: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
}

const PUZZLES: PuzzleDefinition[] = [
  // ============================================================================
  // PAKET 1 — FIGURAL (Soal 56 - 65)
  // ============================================================================
  {
    pack: 1,
    orderNumber: 56,
    subTopic: 'Penalaran Matriks',
    prompt: 'Perhatikan pola matriks gambar 3×3 berikut ini. Tentukan gambar yang tepat untuk mengisi kotak bertanda tanya (?) berdasarkan keteraturan baris dan kolom!',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'circle', fill: 'outline', dots: 1 },
          { shape: 'triangle', fill: 'striped', dots: 2 },
          { shape: 'square', fill: 'solid', dots: 3 },
          { shape: 'triangle', fill: 'solid', dots: 2 },
          { shape: 'square', fill: 'outline', dots: 3 },
          { shape: 'circle', fill: 'striped', dots: 1 },
          { shape: 'square', fill: 'striped', dots: 3 },
          { shape: 'circle', fill: 'solid', dots: 1 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segitiga kosong dengan 2 titik sudut', glyph: { shape: 'triangle', fill: 'outline', dots: 2 } },
      { key: 'B', label: 'Segitiga arsir dengan 2 titik sudut', glyph: { shape: 'triangle', fill: 'striped', dots: 2 } },
      { key: 'C', label: 'Segitiga hitam solid dengan 1 titik sudut', glyph: { shape: 'triangle', fill: 'solid', dots: 1 } },
      { key: 'D', label: 'Persegi kosong dengan 2 titik sudut', glyph: { shape: 'square', fill: 'outline', dots: 2 } },
      { key: 'E', label: 'Lingkaran kosong dengan 3 titik sudut', glyph: { shape: 'circle', fill: 'outline', dots: 3 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Matriks mengikuti aturan Latin Square pada tiga atribut: (1) Bentuk: tiap baris dan kolom memuat Lingkaran, Segitiga, Persegi — maka sel (?) adalah Segitiga. (2) Isian: tiap baris memuat Kosong (outline), Arsir (striped), dan Hitam (solid) — baris ke-3 sudah punya Arsir dan Hitam, maka (?) adalah Kosong. (3) Jumlah titik mengikuti bentuk: Lingkaran = 1, Segitiga = 2, Persegi = 3, sehingga Segitiga memiliki 2 titik sudut.',
  },
  {
    pack: 1,
    orderNumber: 57,
    subTopic: 'Penalaran Matriks',
    prompt: 'Amati rotasi jarum penunjuk dan jumlah garis vertikal pada matriks 3×3 berikut. Gambar manakah yang paling tepat menggantikan tanda tanya (?)?',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'circle', fill: 'outline', arrowDeg: 0, bars: 1 },
          { shape: 'circle', fill: 'outline', arrowDeg: 90, bars: 2 },
          { shape: 'circle', fill: 'outline', arrowDeg: 180, bars: 3 },
          { shape: 'square', fill: 'outline', arrowDeg: 90, bars: 1 },
          { shape: 'square', fill: 'outline', arrowDeg: 180, bars: 2 },
          { shape: 'square', fill: 'outline', arrowDeg: 270, bars: 3 },
          { shape: 'hexagon', fill: 'outline', arrowDeg: 180, bars: 1 },
          { shape: 'hexagon', fill: 'outline', arrowDeg: 270, bars: 2 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segienam, panah mengarah ke kanan (90°), 3 garis', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 90, bars: 3 } },
      { key: 'B', label: 'Segienam, panah mengarah ke atas (0°), 3 garis', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 0, bars: 3 } },
      { key: 'C', label: 'Segienam, panah mengarah ke atas (0°), 2 garis', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 0, bars: 2 } },
      { key: 'D', label: 'Segienam, panah mengarah ke bawah (180°), 3 garis', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 180, bars: 3 } },
      { key: 'E', label: 'Persegi, panah mengarah ke atas (0°), 3 garis', glyph: { shape: 'square', fill: 'outline', arrowDeg: 0, bars: 3 } },
    ],
    correctKey: 'B',
    explanation: 'Kunci Jawaban: B. Tiap baris menggunakan satu jenis bingkai luar (baris 3: segienam/hexagon). Dari kiri ke kanan: (1) Panah berputar +90° searah jarum jam (180° → 270° → 360°/0° mengarah ke atas); (2) Jumlah garis vertikal bertambah 1 tiap kolom (1 → 2 → 3). Maka sel (?) adalah segienam dengan panah ke atas (0°) dan 3 garis.',
  },
  {
    pack: 1,
    orderNumber: 58,
    subTopic: 'Penalaran Matriks',
    prompt: 'Tentukan pola pengisian kuadran berwarna dan titik sudut pada matriks 3×3 berikut untuk melengkapi bagian yang kosong (?):',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'square', quadrant: 0, dots: 1 },
          { shape: 'square', quadrant: 1, dots: 2 },
          { shape: 'square', quadrant: 2, dots: 3 },
          { shape: 'square', quadrant: 1, dots: 2 },
          { shape: 'square', quadrant: 2, dots: 3 },
          { shape: 'square', quadrant: 3, dots: 4 },
          { shape: 'square', quadrant: 2, dots: 3 },
          { shape: 'square', quadrant: 3, dots: 4 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Kuadran kiri-atas terisi, 1 titik sudut', glyph: { shape: 'square', quadrant: 0, dots: 1 } },
      { key: 'B', label: 'Kuadran kanan-bawah terisi, 1 titik sudut', glyph: { shape: 'square', quadrant: 2, dots: 1 } },
      { key: 'C', label: 'Kuadran kiri-atas terisi, 4 titik sudut', glyph: { shape: 'square', quadrant: 0, dots: 4 } },
      { key: 'D', label: 'Kuadran kanan-atas terisi, 1 titik sudut', glyph: { shape: 'square', quadrant: 1, dots: 1 } },
      { key: 'E', label: 'Kuadran kiri-bawah terisi, 2 titik sudut', glyph: { shape: 'square', quadrant: 3, dots: 2 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Posisi kuadran merah bergeser 1 langkah searah jarum jam setiap berpindah ke kanan atau ke bawah: kiri-atas (0) → kanan-atas (1) → kanan-bawah (2) → kiri-bawah (3) → kembali ke kiri-atas (0). Jumlah titik sudut mengikuti kuadran (0→1, 1→2, 2→3, 3→4), sehingga sel (?) memiliki kuadran kiri-atas terisi dengan 1 titik sudut.',
  },
  {
    pack: 1,
    orderNumber: 59,
    subTopic: 'Penalaran Matriks',
    prompt: 'Analisislah hubungan bentuk luar dan bentuk dalam pada matriks 3×3 di bawah ini. Manakah pilihan yang tepat untuk menggantikan tanda tanya (?)?',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'square', fill: 'outline', innerShape: 'circle', innerFill: 'solid' },
          { shape: 'square', fill: 'outline', innerShape: 'triangle', innerFill: 'striped' },
          { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'outline' },
          { shape: 'circle', fill: 'outline', innerShape: 'triangle', innerFill: 'outline' },
          { shape: 'circle', fill: 'outline', innerShape: 'diamond', innerFill: 'solid' },
          { shape: 'circle', fill: 'outline', innerShape: 'circle', innerFill: 'striped' },
          { shape: 'hexagon', fill: 'outline', innerShape: 'diamond', innerFill: 'striped' },
          { shape: 'hexagon', fill: 'outline', innerShape: 'circle', innerFill: 'outline' },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segienam luar kosong, segitiga dalam arsir', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'triangle', innerFill: 'striped' } },
      { key: 'B', label: 'Segienam luar kosong, segitiga dalam hitam solid', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'triangle', innerFill: 'solid' } },
      { key: 'C', label: 'Segienam luar kosong, belah ketupat dalam hitam solid', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'diamond', innerFill: 'solid' } },
      { key: 'D', label: 'Persegi luar kosong, segitiga dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'triangle', innerFill: 'solid' } },
      { key: 'E', label: 'Segienam luar kosong, segitiga dalam kosong', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'triangle', innerFill: 'outline' } },
    ],
    correctKey: 'B',
    explanation: 'Kunci Jawaban: B. Bentuk luar tetap per baris (baris 3 = segienam/hexagon kosong). Bentuk dalam tiap baris selalu memuat 3 jenis: lingkaran, segitiga, belah ketupat — baris 3 baru memuat belah ketupat dan lingkaran, sehingga (?) pasti memuat segitiga di dalam. Isian bentuk dalam tiap baris selalu memuat tepat 1 solid, 1 arsir, 1 kosong — baris 3 sudah punya arsir dan kosong, maka segitiga dalam harus hitam solid.',
  },
  {
    pack: 1,
    orderNumber: 60,
    subTopic: 'Serial Gambar',
    prompt: 'Perhatikan deret perubahan bangun dan arah jarum pada 4 kotak berikut. Tentukan gambar kelima (?) yang melanjutkan pola secara konsisten!',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'triangle', fill: 'outline', arrowDeg: 0 },
          { shape: 'square', fill: 'outline', arrowDeg: 45 },
          { shape: 'pentagon', fill: 'outline', arrowDeg: 90 },
          { shape: 'hexagon', fill: 'outline', arrowDeg: 135 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segienam, panah mengarah ke 180° (bawah)', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 180 } },
      { key: 'B', label: 'Segitiga, panah mengarah ke 180° (bawah)', glyph: { shape: 'triangle', fill: 'outline', arrowDeg: 180 } },
      { key: 'C', label: 'Bintang 4 sudut, panah mengarah ke 180° (bawah)', glyph: { shape: 'star', fill: 'outline', arrowDeg: 180 } },
      { key: 'D', label: 'Bintang 4 sudut, panah mengarah ke 225°', glyph: { shape: 'star', fill: 'outline', arrowDeg: 225 } },
      { key: 'E', label: 'Lingkaran, panah mengarah ke 180° (bawah)', glyph: { shape: 'circle', fill: 'outline', arrowDeg: 180 } },
    ],
    correctKey: 'C',
    explanation: 'Kunci Jawaban: C. Ada dua pola paralel: (1) Banyak sisi poligon bertambah 1 tiap langkah (segitiga 3 → persegi 4 → segilima 5 → segienam 6 → langkah ke-5 poligon bersisi 8 / bintang 4 titik yang memiliki 8 ruas sisi, dan tidak mengulang bentuk sebelumnya); (2) Jarum penunjuk berputar +45° searah jarum jam setiap langkah (0° → 45° → 90° → 135° → 180° tepat mengarah ke bawah). Opsi C memenuhi sudut 180° dan kelanjutan poligon 8 sisi.',
  },
  {
    pack: 1,
    orderNumber: 61,
    subTopic: 'Serial Gambar',
    prompt: 'Amati urutan ke-1 hingga ke-4 berikut. Gambar mana yang paling tepat menempati posisi ke-5 (?)?',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'diamond', fill: 'outline', dots: 1 },
          { shape: 'diamond', fill: 'striped', dots: 2 },
          { shape: 'diamond', fill: 'solid', dots: 3 },
          { shape: 'diamond', fill: 'outline', dots: 4 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Belah ketupat arsir dengan 1 titik sudut', glyph: { shape: 'diamond', fill: 'striped', dots: 1 } },
      { key: 'B', label: 'Belah ketupat hitam solid dengan 1 titik sudut', glyph: { shape: 'diamond', fill: 'solid', dots: 1 } },
      { key: 'C', label: 'Belah ketupat arsir dengan 4 titik sudut', glyph: { shape: 'diamond', fill: 'striped', dots: 4 } },
      { key: 'D', label: 'Belah ketupat kosong dengan 1 titik sudut', glyph: { shape: 'diamond', fill: 'outline', dots: 1 } },
      { key: 'E', label: 'Persegi arsir dengan 1 titik sudut', glyph: { shape: 'square', fill: 'striped', dots: 1 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Pola isian belah ketupat berulang dalam siklus 3 langkah: Kosong → Arsir → Hitam Solid → Kosong → Arsir. Jumlah titik sudut bertambah +1 dengan siklus 4 langkah: 1 → 2 → 3 → 4 → kembali ke 1. Maka posisi ke-5 adalah Belah Ketupat Arsir dengan 1 titik sudut.',
  },
  {
    pack: 1,
    orderNumber: 62,
    subTopic: 'Serial Gambar',
    prompt: 'Perhatikan pergeseran kuadran dan pertambahan garis vertikal pada seri 4 gambar berikut. Tentukan gambar kelima (?)!',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'square', quadrant: 0, bars: 1 },
          { shape: 'square', quadrant: 1, bars: 2 },
          { shape: 'square', quadrant: 2, bars: 3 },
          { shape: 'square', quadrant: 3, bars: 4 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Kuadran kanan-atas merah dengan 1 garis vertikal', glyph: { shape: 'square', quadrant: 1, bars: 1 } },
      { key: 'B', label: 'Kuadran kiri-atas merah dengan 1 garis vertikal', glyph: { shape: 'square', quadrant: 0, bars: 1 } },
      { key: 'C', label: 'Kuadran kiri-atas merah dengan 4 garis vertikal', glyph: { shape: 'square', quadrant: 0, bars: 4 } },
      { key: 'D', label: 'Kuadran kanan-bawah merah dengan 2 garis vertikal', glyph: { shape: 'square', quadrant: 2, bars: 2 } },
      { key: 'E', label: 'Kuadran kiri-bawah merah dengan 1 garis vertikal', glyph: { shape: 'square', quadrant: 3, bars: 1 } },
    ],
    correctKey: 'B',
    explanation: 'Kunci Jawaban: B. Kuadran berwarna merah bergerak searah jarum jam: kiri-atas → kanan-atas → kanan-bawah → kiri-bawah → kembali ke kiri-atas. Jumlah garis vertikal bersiklus 1 → 2 → 3 → 4 → kembali ke 1.',
  },
  {
    pack: 1,
    orderNumber: 63,
    subTopic: 'Analogi Gambar',
    prompt: 'Perhatikan hubungan perubahan antara gambar pertama dan kedua pada pasangan sebelah kiri, lalu terapkan aturan yang sama pada gambar sebelah kanan untuk menemukan (?):',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'triangle', fill: 'outline', innerShape: 'circle', innerFill: 'solid' },
        { shape: 'circle', fill: 'outline', innerShape: 'triangle', innerFill: 'solid' },
        { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'solid' },
        id
      ),
    options: [
      { key: 'A', label: 'Belah ketupat luar kosong, persegi dalam hitam solid', glyph: { shape: 'diamond', fill: 'outline', innerShape: 'square', innerFill: 'solid' } },
      { key: 'B', label: 'Belah ketupat luar hitam solid, persegi dalam kosong', glyph: { shape: 'diamond', fill: 'solid', innerShape: 'square', innerFill: 'outline' } },
      { key: 'C', label: 'Persegi luar kosong, belah ketupat dalam kosong', glyph: { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'outline' } },
      { key: 'D', label: 'Belah ketupat luar kosong, lingkaran dalam hitam solid', glyph: { shape: 'diamond', fill: 'outline', innerShape: 'circle', innerFill: 'solid' } },
      { key: 'E', label: 'Segienam luar kosong, persegi dalam hitam solid', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'square', innerFill: 'solid' } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Hubungan pasangan kiri: bentuk luar dan bentuk dalam bertukar posisi (segitiga luar ↔ lingkaran dalam), sedangkan sifat isiannya tetap (luar tetap kosong/outline, dalam tetap hitam solid). Diterapkan ke persegi luar + belah ketupat dalam → menjadi belah ketupat luar kosong + persegi dalam hitam solid.',
  },
  {
    pack: 1,
    orderNumber: 64,
    subTopic: 'Analogi Gambar',
    prompt: 'Tentukan gambar yang memiliki hubungan analogi serupa dengan pasangan di sebelah kiri:',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'pentagon', fill: 'outline', arrowDeg: 0, dots: 1 },
        { shape: 'pentagon', fill: 'solid', arrowDeg: 180, dots: 2 },
        { shape: 'hexagon', fill: 'outline', arrowDeg: 90, dots: 2 },
        id
      ),
    options: [
      { key: 'A', label: 'Segienam hitam solid, panah 270° (kiri), 3 titik', glyph: { shape: 'hexagon', fill: 'solid', arrowDeg: 270, dots: 3 } },
      { key: 'B', label: 'Segienam hitam solid, panah 180° (bawah), 3 titik', glyph: { shape: 'hexagon', fill: 'solid', arrowDeg: 180, dots: 3 } },
      { key: 'C', label: 'Segienam kosong, panah 270° (kiri), 3 titik', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 270, dots: 3 } },
      { key: 'D', label: 'Segienam hitam solid, panah 270° (kiri), 4 titik', glyph: { shape: 'hexagon', fill: 'solid', arrowDeg: 270, dots: 4 } },
      { key: 'E', label: 'Segilima hitam solid, panah 270° (kiri), 3 titik', glyph: { shape: 'pentagon', fill: 'solid', arrowDeg: 270, dots: 3 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Aturan transformasi dari kiri ke kanan: (1) Bentuk tetap (segienam); (2) Isian berubah dari kosong menjadi hitam solid; (3) Panah berputar 180° (dari 90° kanan → 270° kiri); (4) Jumlah titik sudut bertambah 1 (2 → 3).',
  },
  {
    pack: 1,
    orderNumber: 65,
    subTopic: 'Analogi Gambar',
    prompt: 'Analisislah perubahan bentuk, rotasi, dan garis pada pasangan gambar kiri untuk menentukan hasil transformasi pada pasangan gambar kanan (?):',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'cross', fill: 'outline', rotate: 0, bars: 1 },
        { shape: 'cross', fill: 'striped', rotate: 45, bars: 2 },
        { shape: 'square', fill: 'outline', rotate: 0, bars: 2 },
        id
      ),
    options: [
      { key: 'A', label: 'Persegi arsir diputar 45° (bentuk belah ketupat), 3 garis', glyph: { shape: 'square', fill: 'striped', rotate: 45, bars: 3 } },
      { key: 'B', label: 'Persegi hitam solid diputar 45°, 3 garis', glyph: { shape: 'square', fill: 'solid', rotate: 45, bars: 3 } },
      { key: 'C', label: 'Persegi arsir tanpa rotasi, 3 garis', glyph: { shape: 'square', fill: 'striped', rotate: 0, bars: 3 } },
      { key: 'D', label: 'Persegi arsir diputar 45°, 1 garis', glyph: { shape: 'square', fill: 'striped', rotate: 45, bars: 1 } },
      { key: 'E', label: 'Lingkaran arsir, 3 garis', glyph: { shape: 'circle', fill: 'striped', rotate: 45, bars: 3 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Transformasi pasangan kiri: bangun diputar 45°, isian berubah dari kosong menjadi arsir diagonal, dan jumlah garis vertikal bertambah +1 (1 → 2). Maka persegi kosong dengan 2 garis berubah menjadi persegi arsir diputar 45° dengan 3 garis.',
  },

  // ============================================================================
  // PAKET 2 — FIGURAL (Soal 56 - 65)
  // ============================================================================
  {
    pack: 2,
    orderNumber: 56,
    subTopic: 'Penalaran Matriks',
    prompt: 'Perhatikan matriks 3×3 di bawah ini. Pilihlah gambar yang paling tepat mengisi kotak kosong bertanda tanya (?)!',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'square', fill: 'solid', innerShape: 'circle', innerFill: 'outline' },
          { shape: 'triangle', fill: 'solid', innerShape: 'square', innerFill: 'outline' },
          { shape: 'circle', fill: 'solid', innerShape: 'triangle', innerFill: 'outline' },
          { shape: 'triangle', fill: 'outline', innerShape: 'circle', innerFill: 'solid' },
          { shape: 'circle', fill: 'outline', innerShape: 'square', innerFill: 'solid' },
          { shape: 'square', fill: 'outline', innerShape: 'triangle', innerFill: 'solid' },
          { shape: 'circle', fill: 'striped', innerShape: 'circle', innerFill: 'outline' },
          { shape: 'square', fill: 'striped', innerShape: 'square', innerFill: 'outline' },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segitiga luar arsir, segitiga dalam kosong', glyph: { shape: 'triangle', fill: 'striped', innerShape: 'triangle', innerFill: 'outline' } },
      { key: 'B', label: 'Segitiga luar hitam solid, segitiga dalam kosong', glyph: { shape: 'triangle', fill: 'solid', innerShape: 'triangle', innerFill: 'outline' } },
      { key: 'C', label: 'Segitiga luar arsir, persegi dalam kosong', glyph: { shape: 'triangle', fill: 'striped', innerShape: 'square', innerFill: 'outline' } },
      { key: 'D', label: 'Persegi luar arsir, segitiga dalam kosong', glyph: { shape: 'square', fill: 'striped', innerShape: 'triangle', innerFill: 'outline' } },
      { key: 'E', label: 'Segitiga luar arsir, segitiga dalam hitam solid', glyph: { shape: 'triangle', fill: 'striped', innerShape: 'triangle', innerFill: 'solid' } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Perhatikan pola tiap baris dan kolom: (1) Bentuk luar tiap baris terdiri atas Persegi, Segitiga, Lingkaran — baris 3 sudah memiliki Lingkaran dan Persegi, maka (?) adalah Segitiga luar; (2) Isian luar tiap baris seragam (baris 1 solid, baris 2 kosong, baris 3 arsir); (3) Bentuk dalam tiap kolom selalu seragam (kolom 1 lingkaran, kolom 2 persegi, kolom 3 segitiga), dan di baris 3 isian bentuk dalam kosong.',
  },
  {
    pack: 2,
    orderNumber: 57,
    subTopic: 'Penalaran Matriks',
    prompt: 'Amati pola arah panah dan bentuk luar pada matriks 3×3 berikut untuk menentukan isi sel (?):',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'diamond', fill: 'outline', arrowDeg: 0 },
          { shape: 'diamond', fill: 'outline', arrowDeg: 135 },
          { shape: 'diamond', fill: 'outline', arrowDeg: 270 },
          { shape: 'pentagon', fill: 'outline', arrowDeg: 90 },
          { shape: 'pentagon', fill: 'outline', arrowDeg: 225 },
          { shape: 'pentagon', fill: 'outline', arrowDeg: 0 },
          { shape: 'circle', fill: 'outline', arrowDeg: 180 },
          { shape: 'circle', fill: 'outline', arrowDeg: 315 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Lingkaran, panah mengarah ke 90° (kanan)', glyph: { shape: 'circle', fill: 'outline', arrowDeg: 90 } },
      { key: 'B', label: 'Lingkaran, panah mengarah ke 45° (kanan-atas)', glyph: { shape: 'circle', fill: 'outline', arrowDeg: 45 } },
      { key: 'C', label: 'Lingkaran, panah mengarah ke 135° (kanan-bawah)', glyph: { shape: 'circle', fill: 'outline', arrowDeg: 135 } },
      { key: 'D', label: 'Lingkaran, panah mengarah ke 0° (atas)', glyph: { shape: 'circle', fill: 'outline', arrowDeg: 0 } },
      { key: 'E', label: 'Segilima, panah mengarah ke 90° (kanan)', glyph: { shape: 'pentagon', fill: 'outline', arrowDeg: 90 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Di setiap baris, arah panah bertambah +135° searah jarum jam dari kolom ke kolom: Baris 1 (0° → 135° → 270°), Baris 2 (90° → 225° → 360°/0°), Baris 3 (180° → 315° → 450° mod 360° = 90°). Bingkai luar baris 3 adalah lingkaran.',
  },
  {
    pack: 2,
    orderNumber: 58,
    subTopic: 'Penalaran Matriks',
    prompt: 'Temukan aturan pengurangan/penjumlahan elemen titik sudut dan garis pada matriks 3×3 berikut untuk menentukan kotak (?):',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'circle', fill: 'outline', dots: 1, bars: 3 },
          { shape: 'circle', fill: 'outline', dots: 2, bars: 2 },
          { shape: 'circle', fill: 'outline', dots: 3, bars: 1 },
          { shape: 'triangle', fill: 'outline', dots: 2, bars: 4 },
          { shape: 'triangle', fill: 'outline', dots: 3, bars: 3 },
          { shape: 'triangle', fill: 'outline', dots: 4, bars: 2 },
          { shape: 'star', fill: 'outline', dots: 1, bars: 4 },
          { shape: 'star', fill: 'outline', dots: 2, bars: 3 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Bintang, 3 titik sudut, 2 garis vertikal', glyph: { shape: 'star', fill: 'outline', dots: 3, bars: 2 } },
      { key: 'B', label: 'Bintang, 3 titik sudut, 1 garis vertikal', glyph: { shape: 'star', fill: 'outline', dots: 3, bars: 1 } },
      { key: 'C', label: 'Bintang, 4 titik sudut, 2 garis vertikal', glyph: { shape: 'star', fill: 'outline', dots: 4, bars: 2 } },
      { key: 'D', label: 'Segitiga, 3 titik sudut, 2 garis vertikal', glyph: { shape: 'triangle', fill: 'outline', dots: 3, bars: 2 } },
      { key: 'E', label: 'Bintang, 2 titik sudut, 2 garis vertikal', glyph: { shape: 'star', fill: 'outline', dots: 2, bars: 2 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Di setiap baris, jumlah titik sudut bertambah +1 (1 → 2 → 3), sedangkan jumlah garis vertikal berkurang 1 (4 → 3 → 2). Bingkai baris ke-3 adalah bintang 4 titik.',
  },
  {
    pack: 2,
    orderNumber: 59,
    subTopic: 'Penalaran Matriks',
    prompt: 'Perhatikan kombinasi bentuk, rotasi, dan kuadran pada matriks 3×3 berikut. Kotak manakah yang tepat untuk mengisi (?)?',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'cross', fill: 'outline', rotate: 0 },
          { shape: 'cross', fill: 'striped', rotate: 45 },
          { shape: 'cross', fill: 'solid', rotate: 0 },
          { shape: 'triangle', fill: 'striped', rotate: 0 },
          { shape: 'triangle', fill: 'solid', rotate: 90 },
          { shape: 'triangle', fill: 'outline', rotate: 180 },
          { shape: 'star', fill: 'solid', rotate: 0 },
          { shape: 'star', fill: 'outline', rotate: 45 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Bintang arsir tanpa rotasi (0°)', glyph: { shape: 'star', fill: 'striped', rotate: 0 } },
      { key: 'B', label: 'Bintang arsir diputar 45°', glyph: { shape: 'star', fill: 'striped', rotate: 45 } },
      { key: 'C', label: 'Bintang kosong tanpa rotasi (0°)', glyph: { shape: 'star', fill: 'outline', rotate: 0 } },
      { key: 'D', label: 'Bintang hitam solid diputar 45°', glyph: { shape: 'star', fill: 'solid', rotate: 45 } },
      { key: 'E', label: 'Tanda silang arsir tanpa rotasi (0°)', glyph: { shape: 'cross', fill: 'striped', rotate: 0 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Pada baris 3 (bintang), isian mengikuti siklus 3 jenis: Solid → Kosong → Arsir. Pada kolom ke-3 untuk simetri 4-lipat (baris 1 dan 3), rotasi berselang-seling 0° → 45° → 0°. Maka sel (?) adalah Bintang arsir dengan rotasi 0°.',
  },
  {
    pack: 2,
    orderNumber: 60,
    subTopic: 'Serial Gambar',
    prompt: 'Amati urutan ke-1 hingga ke-4 berikut. Tentukan pola gambar ke-5 (?) yang paling logis!',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'circle', fill: 'outline', arrowDeg: 0, dots: 1 },
          { shape: 'circle', fill: 'striped', arrowDeg: 90, dots: 2 },
          { shape: 'circle', fill: 'solid', arrowDeg: 180, dots: 3 },
          { shape: 'circle', fill: 'outline', arrowDeg: 270, dots: 4 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Lingkaran arsir, panah ke atas (0°), 1 titik sudut', glyph: { shape: 'circle', fill: 'striped', arrowDeg: 0, dots: 1 } },
      { key: 'B', label: 'Lingkaran hitam solid, panah ke atas (0°), 1 titik sudut', glyph: { shape: 'circle', fill: 'solid', arrowDeg: 0, dots: 1 } },
      { key: 'C', label: 'Lingkaran arsir, panah ke kanan (90°), 1 titik sudut', glyph: { shape: 'circle', fill: 'striped', arrowDeg: 90, dots: 1 } },
      { key: 'D', label: 'Lingkaran arsir, panah ke atas (0°), 4 titik sudut', glyph: { shape: 'circle', fill: 'striped', arrowDeg: 0, dots: 4 } },
      { key: 'E', label: 'Lingkaran kosong, panah ke atas (0°), 1 titik sudut', glyph: { shape: 'circle', fill: 'outline', arrowDeg: 0, dots: 1 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Tiga aturan berjalan bersamaan: (1) Isian lingkaran bersiklus 3 (Kosong → Arsir → Solid → Kosong → Arsir); (2) Panah berputar +90° searah jarum jam (0° → 90° → 180° → 270° → 0°); (3) Titik sudut bersiklus 4 (1 → 2 → 3 → 4 → 1).',
  },
  {
    pack: 2,
    orderNumber: 61,
    subTopic: 'Serial Gambar',
    prompt: 'Perhatikan perubahan bangun dalam dan rotasi bangun luar pada deret 4 gambar berikut. Manakah gambar ke-5 (?)?',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'square', fill: 'outline', innerShape: 'triangle', innerFill: 'solid', rotate: 0 },
          { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'outline', rotate: 45 },
          { shape: 'square', fill: 'outline', innerShape: 'circle', innerFill: 'solid', rotate: 0 },
          { shape: 'square', fill: 'outline', innerShape: 'triangle', innerFill: 'outline', rotate: 45 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Persegi (0°), belah ketupat dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'solid', rotate: 0 } },
      { key: 'B', label: 'Persegi (45°), belah ketupat dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'solid', rotate: 45 } },
      { key: 'C', label: 'Persegi (0°), belah ketupat dalam kosong', glyph: { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'outline', rotate: 0 } },
      { key: 'D', label: 'Persegi (0°), lingkaran dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'circle', innerFill: 'solid', rotate: 0 } },
      { key: 'E', label: 'Persegi (0°), segitiga dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'triangle', innerFill: 'solid', rotate: 0 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Rotasi keseluruhan bergantian 0° → 45° → 0° → 45° → 0°. Bentuk dalam mengikuti siklus 3 (Segitiga → Belah Ketupat → Lingkaran → Segitiga → Belah Ketupat). Isian bentuk dalam bergantian Solid → Kosong → Solid → Kosong → Solid.',
  },
  {
    pack: 2,
    orderNumber: 62,
    subTopic: 'Serial Gambar',
    prompt: 'Tentukan kelanjutan pola panah dan jumlah garis pada deret gambar berikut:',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'hexagon', fill: 'outline', arrowDeg: 315, bars: 4 },
          { shape: 'hexagon', fill: 'outline', arrowDeg: 270, bars: 3 },
          { shape: 'hexagon', fill: 'outline', arrowDeg: 225, bars: 2 },
          { shape: 'hexagon', fill: 'outline', arrowDeg: 180, bars: 1 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segienam, panah ke 135° (kanan-bawah), 4 garis', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 135, bars: 4 } },
      { key: 'B', label: 'Segienam, panah ke 135° (kanan-bawah), 2 garis', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 135, bars: 2 } },
      { key: 'C', label: 'Segienam, panah ke 225° (kiri-bawah), 4 garis', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 225, bars: 4 } },
      { key: 'D', label: 'Segienam, panah ke 90° (kanan), 4 garis', glyph: { shape: 'hexagon', fill: 'outline', arrowDeg: 90, bars: 4 } },
      { key: 'E', label: 'Segilima, panah ke 135° (kanan-bawah), 4 garis', glyph: { shape: 'pentagon', fill: 'outline', arrowDeg: 135, bars: 4 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Panah berputar berlawanan arah jarum jam sebesar -45° tiap langkah (315° → 270° → 225° → 180° → 135°). Jumlah garis berkurang 1 dan berulang pada siklus 4→3→2→1→4.',
  },
  {
    pack: 2,
    orderNumber: 63,
    subTopic: 'Analogi Gambar',
    prompt: 'Amati perubahan gambar pertama ke gambar kedua di sebelah kiri. Terapkan transformasi yang sama pada gambar ketiga untuk memperoleh (?):',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'square', quadrant: 0, bars: 1 },
        { shape: 'square', quadrant: 2, bars: 3 },
        { shape: 'square', quadrant: 1, bars: 2 },
        id
      ),
    options: [
      { key: 'A', label: 'Kuadran kiri-bawah merah, 4 garis vertikal', glyph: { shape: 'square', quadrant: 3, bars: 4 } },
      { key: 'B', label: 'Kuadran kiri-bawah merah, 2 garis vertikal', glyph: { shape: 'square', quadrant: 3, bars: 2 } },
      { key: 'C', label: 'Kuadran kanan-bawah merah, 4 garis vertikal', glyph: { shape: 'square', quadrant: 2, bars: 4 } },
      { key: 'D', label: 'Kuadran kiri-atas merah, 4 garis vertikal', glyph: { shape: 'square', quadrant: 0, bars: 4 } },
      { key: 'E', label: 'Kuadran kiri-bawah merah, 3 garis vertikal', glyph: { shape: 'square', quadrant: 3, bars: 3 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Kuadran berpindah secara diagonal/berputar 180° (dari kiri-atas [0] ke kanan-bawah [2], maka dari kanan-atas [1] menjadi kiri-bawah [3]). Jumlah garis bertambah +2 (1 → 3, maka 2 → 4).',
  },
  {
    pack: 2,
    orderNumber: 64,
    subTopic: 'Analogi Gambar',
    prompt: 'Tentukan gambar yang melengkapi analogi visual berikut:',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'triangle', fill: 'solid', innerShape: 'circle', innerFill: 'outline' },
        { shape: 'triangle', fill: 'outline', innerShape: 'circle', innerFill: 'solid' },
        { shape: 'hexagon', fill: 'solid', innerShape: 'square', innerFill: 'outline' },
        id
      ),
    options: [
      { key: 'A', label: 'Segienam luar kosong, persegi dalam hitam solid', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'square', innerFill: 'solid' } },
      { key: 'B', label: 'Persegi luar kosong, segienam dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'hexagon', innerFill: 'solid' } },
      { key: 'C', label: 'Segienam luar arsir, persegi dalam hitam solid', glyph: { shape: 'hexagon', fill: 'striped', innerShape: 'square', innerFill: 'solid' } },
      { key: 'D', label: 'Segienam luar kosong, persegi dalam kosong', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'square', innerFill: 'outline' } },
      { key: 'E', label: 'Segienam luar hitam solid, persegi dalam hitam solid', glyph: { shape: 'hexagon', fill: 'solid', innerShape: 'square', innerFill: 'solid' } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Bentuk luar dan bentuk dalam tetap pada posisinya, namun warnanya saling bertukar (inversi): luar dari hitam solid menjadi kosong, sedangkan dalam dari kosong menjadi hitam solid.',
  },
  {
    pack: 2,
    orderNumber: 65,
    subTopic: 'Analogi Gambar',
    prompt: 'Pilihlah satu gambar dari opsi A–E yang paling tepat mengisi tanda tanya (?) berdasarkan aturan transformasi pasangan kiri:',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'star', fill: 'outline', rotate: 0, dots: 3 },
        { shape: 'star', fill: 'striped', rotate: 45, dots: 1 },
        { shape: 'diamond', fill: 'outline', rotate: 0, dots: 4 },
        id
      ),
    options: [
      { key: 'A', label: 'Belah ketupat arsir diputar 45°, 2 titik sudut', glyph: { shape: 'diamond', fill: 'striped', rotate: 45, dots: 2 } },
      { key: 'B', label: 'Belah ketupat arsir tanpa rotasi, 2 titik sudut', glyph: { shape: 'diamond', fill: 'striped', rotate: 0, dots: 2 } },
      { key: 'C', label: 'Belah ketupat hitam solid diputar 45°, 2 titik sudut', glyph: { shape: 'diamond', fill: 'solid', rotate: 45, dots: 2 } },
      { key: 'D', label: 'Belah ketupat arsir diputar 45°, 1 titik sudut', glyph: { shape: 'diamond', fill: 'striped', rotate: 45, dots: 1 } },
      { key: 'E', label: 'Persegi arsir diputar 45°, 2 titik sudut', glyph: { shape: 'square', fill: 'striped', rotate: 45, dots: 2 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Transformasi pasangan kiri: bangun diputar 45°, isian berubah dari kosong ke arsir diagonal, dan jumlah titik berkurang 2 (3 → 1, maka 4 → 2).',
  },

  // ============================================================================
  // PAKET 3 — FIGURAL HOTS (Soal 56 - 65)
  // ============================================================================
  {
    pack: 3,
    orderNumber: 56,
    subTopic: 'Penalaran Matriks',
    prompt: 'Matriks 3×3 berikut memuat tiga variabel simultan: bentuk luar, isian, dan jumlah titik sudut. Tentukan sel (?) yang benar!',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'pentagon', fill: 'outline', dots: 4 },
          { shape: 'hexagon', fill: 'striped', dots: 2 },
          { shape: 'star', fill: 'solid', dots: 1 },
          { shape: 'hexagon', fill: 'solid', dots: 2 },
          { shape: 'star', fill: 'outline', dots: 1 },
          { shape: 'pentagon', fill: 'striped', dots: 4 },
          { shape: 'star', fill: 'striped', dots: 1 },
          { shape: 'pentagon', fill: 'solid', dots: 4 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segienam kosong dengan 2 titik sudut', glyph: { shape: 'hexagon', fill: 'outline', dots: 2 } },
      { key: 'B', label: 'Segienam arsir dengan 2 titik sudut', glyph: { shape: 'hexagon', fill: 'striped', dots: 2 } },
      { key: 'C', label: 'Segienam kosong dengan 4 titik sudut', glyph: { shape: 'hexagon', fill: 'outline', dots: 4 } },
      { key: 'D', label: 'Segilima kosong dengan 2 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', dots: 2 } },
      { key: 'E', label: 'Bintang kosong dengan 1 titik sudut', glyph: { shape: 'star', fill: 'outline', dots: 1 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Menggunakan prinsip Latin Square 3×3: baris ke-3 sudah memiliki Bintang (arsir, 1 titik) dan Segilima (solid, 4 titik), sehingga kotak (?) harus berisi Segienam (bentuk ke-3), Kosong/outline (isian ke-3), dan 2 titik sudut (pasangan tetap untuk Segienam pada matriks ini).',
  },
  {
    pack: 3,
    orderNumber: 57,
    subTopic: 'Penalaran Matriks',
    prompt: 'Analisislah penjumlahan sudut panah (dalam kelipatan 45°) dari kolom 1 + kolom 2 = kolom 3 pada setiap baris matriks 3×3 berikut:',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'circle', fill: 'outline', arrowDeg: 45, dots: 1 },
          { shape: 'circle', fill: 'outline', arrowDeg: 90, dots: 2 },
          { shape: 'circle', fill: 'outline', arrowDeg: 135, dots: 3 },
          { shape: 'square', fill: 'outline', arrowDeg: 90, dots: 2 },
          { shape: 'square', fill: 'outline', arrowDeg: 180, dots: 1 },
          { shape: 'square', fill: 'outline', arrowDeg: 270, dots: 3 },
          { shape: 'diamond', fill: 'outline', arrowDeg: 135, dots: 1 },
          { shape: 'diamond', fill: 'outline', arrowDeg: 180, dots: 3 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Belah ketupat, panah ke 315° (kiri-atas), 4 titik sudut', glyph: { shape: 'diamond', fill: 'outline', arrowDeg: 315, dots: 4 } },
      { key: 'B', label: 'Belah ketupat, panah ke 45° (kanan-atas), 4 titik sudut', glyph: { shape: 'diamond', fill: 'outline', arrowDeg: 45, dots: 4 } },
      { key: 'C', label: 'Belah ketupat, panah ke 315° (kiri-atas), 2 titik sudut', glyph: { shape: 'diamond', fill: 'outline', arrowDeg: 315, dots: 2 } },
      { key: 'D', label: 'Persegi, panah ke 315° (kiri-atas), 4 titik sudut', glyph: { shape: 'square', fill: 'outline', arrowDeg: 315, dots: 4 } },
      { key: 'E', label: 'Belah ketupat, panah ke 270° (kiri), 4 titik sudut', glyph: { shape: 'diamond', fill: 'outline', arrowDeg: 270, dots: 4 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Kolom 3 adalah jumlah dari Kolom 1 dan Kolom 2 per baris: (1) Sudut panah baris 3: 135° + 180° = 315° (arah kiri-atas); (2) Jumlah titik sudut baris 3: 1 + 3 = 4 titik; (3) Bingkai baris 3 tetap Belah Ketupat.',
  },
  {
    pack: 3,
    orderNumber: 58,
    subTopic: 'Penalaran Matriks',
    prompt: 'Amati hubungan bentuk luar, bentuk dalam, dan rotasi pada matriks 3×3 berikut untuk menentukan elemen (?):',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'cross', fill: 'outline', innerShape: 'circle', innerFill: 'solid', rotate: 0 },
          { shape: 'cross', fill: 'outline', innerShape: 'diamond', innerFill: 'striped', rotate: 45 },
          { shape: 'cross', fill: 'outline', innerShape: 'square', innerFill: 'outline', rotate: 0 },
          { shape: 'hexagon', fill: 'outline', innerShape: 'diamond', innerFill: 'outline', rotate: 0 },
          { shape: 'hexagon', fill: 'outline', innerShape: 'square', innerFill: 'solid', rotate: 30 },
          { shape: 'hexagon', fill: 'outline', innerShape: 'circle', innerFill: 'striped', rotate: 0 },
          { shape: 'square', fill: 'outline', innerShape: 'square', innerFill: 'striped', rotate: 0 },
          { shape: 'square', fill: 'outline', innerShape: 'circle', innerFill: 'outline', rotate: 45 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Persegi luar (0°), belah ketupat dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'solid', rotate: 0 } },
      { key: 'B', label: 'Persegi luar (45°), belah ketupat dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'solid', rotate: 45 } },
      { key: 'C', label: 'Persegi luar (0°), belah ketupat dalam arsir', glyph: { shape: 'square', fill: 'outline', innerShape: 'diamond', innerFill: 'striped', rotate: 0 } },
      { key: 'D', label: 'Persegi luar (0°), lingkaran dalam hitam solid', glyph: { shape: 'square', fill: 'outline', innerShape: 'circle', innerFill: 'solid', rotate: 0 } },
      { key: 'E', label: 'Segienam luar (0°), belah ketupat dalam hitam solid', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'diamond', innerFill: 'solid', rotate: 0 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Pada baris 3: (1) Bingkai luar adalah Persegi kosong dengan rotasi 0° → 45° → 0°; (2) Bentuk dalam adalah Latin Square (Persegi, Lingkaran, Belah Ketupat) sehingga (?) berisi Belah Ketupat; (3) Isian bentuk dalam terdiri dari Arsir, Kosong, Solid sehingga (?) berisi hitam solid.',
  },
  {
    pack: 3,
    orderNumber: 59,
    subTopic: 'Penalaran Matriks',
    prompt: 'Perhatikan pola pergeseran kuadran dan jumlah garis vertikal pada matriks 3×3 berikut. Gambar mana yang tepat mengisi (?)?',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'square', quadrant: 3, bars: 1 },
          { shape: 'square', quadrant: 2, bars: 3 },
          { shape: 'square', quadrant: 1, bars: 2 },
          { shape: 'square', quadrant: 2, bars: 2 },
          { shape: 'square', quadrant: 1, bars: 1 },
          { shape: 'square', quadrant: 0, bars: 3 },
          { shape: 'square', quadrant: 1, bars: 3 },
          { shape: 'square', quadrant: 0, bars: 2 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Kuadran kiri-bawah merah dengan 1 garis vertikal', glyph: { shape: 'square', quadrant: 3, bars: 1 } },
      { key: 'B', label: 'Kuadran kanan-bawah merah dengan 1 garis vertikal', glyph: { shape: 'square', quadrant: 2, bars: 1 } },
      { key: 'C', label: 'Kuadran kiri-bawah merah dengan 3 garis vertikal', glyph: { shape: 'square', quadrant: 3, bars: 3 } },
      { key: 'D', label: 'Kuadran kanan-atas merah dengan 1 garis vertikal', glyph: { shape: 'square', quadrant: 1, bars: 1 } },
      { key: 'E', label: 'Kuadran kiri-atas merah dengan 2 garis vertikal', glyph: { shape: 'square', quadrant: 0, bars: 2 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Di setiap baris, kuadran bergeser 1 langkah berlawanan arah jarum jam (baris 3: kanan-atas [1] → kiri-atas [0] → kiri-bawah [3]). Jumlah garis di tiap baris dan kolom membentuk Latin Square {1, 2, 3}; baris 3 sudah memiliki 3 dan 2, maka (?) memiliki 1 garis.',
  },
  {
    pack: 3,
    orderNumber: 60,
    subTopic: 'Serial Gambar',
    prompt: 'Amati urutan 4 panel berikut yang memadukan rotasi jarum asimetris dan rotasi bangun. Tentukan panel ke-5 (?)!',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'triangle', fill: 'outline', arrowDeg: 0, bars: 1 },
          { shape: 'triangle', fill: 'striped', arrowDeg: 135, bars: 2 },
          { shape: 'triangle', fill: 'solid', arrowDeg: 270, bars: 3 },
          { shape: 'triangle', fill: 'outline', arrowDeg: 45, bars: 4 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segitiga arsir, panah ke 180° (bawah), 1 garis', glyph: { shape: 'triangle', fill: 'striped', arrowDeg: 180, bars: 1 } },
      { key: 'B', label: 'Segitiga arsir, panah ke 90° (kanan), 1 garis', glyph: { shape: 'triangle', fill: 'striped', arrowDeg: 90, bars: 1 } },
      { key: 'C', label: 'Segitiga hitam solid, panah ke 180° (bawah), 1 garis', glyph: { shape: 'triangle', fill: 'solid', arrowDeg: 180, bars: 1 } },
      { key: 'D', label: 'Segitiga arsir, panah ke 180° (bawah), 3 garis', glyph: { shape: 'triangle', fill: 'striped', arrowDeg: 180, bars: 3 } },
      { key: 'E', label: 'Segitiga kosong, panah ke 180° (bawah), 2 garis', glyph: { shape: 'triangle', fill: 'outline', arrowDeg: 180, bars: 2 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Panah berputar +135° searah jarum jam setiap langkah: 0° → 135° → 270° → 45° → 180°. Isian segitiga bersiklus 3 (Kosong → Arsir → Solid → Kosong → Arsir) dan jumlah garis bersiklus 4 (1 → 2 → 3 → 4 → 1).',
  },
  {
    pack: 3,
    orderNumber: 61,
    subTopic: 'Serial Gambar',
    prompt: 'Tentukan panel ke-5 (?) yang melanjutkan pola berselang-seling berikut secara konsisten:',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'pentagon', fill: 'outline', innerShape: 'circle', innerFill: 'solid', dots: 1 },
          { shape: 'hexagon', fill: 'outline', innerShape: 'square', innerFill: 'striped', dots: 3 },
          { shape: 'pentagon', fill: 'outline', innerShape: 'diamond', innerFill: 'outline', dots: 2 },
          { shape: 'hexagon', fill: 'outline', innerShape: 'circle', innerFill: 'solid', dots: 4 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segilima luar, persegi dalam arsir, 3 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', innerShape: 'square', innerFill: 'striped', dots: 3 } },
      { key: 'B', label: 'Segienam luar, persegi dalam arsir, 3 titik sudut', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'square', innerFill: 'striped', dots: 3 } },
      { key: 'C', label: 'Segilima luar, persegi dalam kosong, 3 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', innerShape: 'square', innerFill: 'outline', dots: 3 } },
      { key: 'D', label: 'Segilima luar, segitiga dalam arsir, 1 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', innerShape: 'triangle', innerFill: 'striped', dots: 1 } },
      { key: 'E', label: 'Segilima luar, persegi dalam arsir, 1 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', innerShape: 'square', innerFill: 'striped', dots: 1 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Pola serial majemuk: (1) Bingkai luar bergantian Segilima ↔ Segienam → ke-5 Segilima; (2) Bentuk dalam bersiklus 3 (Lingkaran → Persegi → Belah Ketupat → Lingkaran → Persegi); (3) Isian dalam bersiklus 3 (Solid → Arsir → Kosong → Solid → Arsir); (4) Jumlah titik mengikuti pola +2, -1, +2, -1: 1 → 3 → 2 → 4 → 3.',
  },
  {
    pack: 3,
    orderNumber: 62,
    subTopic: 'Serial Gambar',
    prompt: 'Analisislah posisi kuadran dan arah rotasi jarum pada deret 4 gambar berikut. Manakah gambar ke-5 (?)?',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'square', quadrant: 0, arrowDeg: 0 },
          { shape: 'square', quadrant: 2, arrowDeg: 90 },
          { shape: 'square', quadrant: 1, arrowDeg: 180 },
          { shape: 'square', quadrant: 3, arrowDeg: 270 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Kuadran kiri-atas merah dengan panah mengarah ke atas (0°)', glyph: { shape: 'square', quadrant: 0, arrowDeg: 0 } },
      { key: 'B', label: 'Kuadran kanan-bawah merah dengan panah mengarah ke atas (0°)', glyph: { shape: 'square', quadrant: 2, arrowDeg: 0 } },
      { key: 'C', label: 'Kuadran kiri-atas merah dengan panah mengarah ke kanan (90°)', glyph: { shape: 'square', quadrant: 0, arrowDeg: 90 } },
      { key: 'D', label: 'Kuadran kanan-atas merah dengan panah mengarah ke atas (0°)', glyph: { shape: 'square', quadrant: 1, arrowDeg: 0 } },
      { key: 'E', label: 'Kuadran kiri-bawah merah dengan panah mengarah ke bawah (180°)', glyph: { shape: 'square', quadrant: 3, arrowDeg: 180 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Urutan kuadran melompat +2, -1, +2, -1 (0 → 2 → 1 → 3 → kembali ke 0 yaitu kiri-atas). Sementara panah berputar konsisten +90° searah jarum jam (0° → 90° → 180° → 270° → 0°).',
  },
  {
    pack: 3,
    orderNumber: 63,
    subTopic: 'Analogi Gambar',
    prompt: 'Perhatikan transformasi antara dua gambar di sisi kiri, lalu pilih hasil transformasi yang setara untuk gambar di sisi kanan (?):',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'cross', fill: 'outline', innerShape: 'square', innerFill: 'solid', rotate: 0 },
        { shape: 'square', fill: 'solid', innerShape: 'cross', innerFill: 'outline', rotate: 45 },
        { shape: 'hexagon', fill: 'outline', innerShape: 'triangle', innerFill: 'solid', rotate: 0 },
        id
      ),
    options: [
      { key: 'A', label: 'Segitiga luar hitam solid diputar 45°, segienam dalam kosong', glyph: { shape: 'triangle', fill: 'solid', innerShape: 'hexagon', innerFill: 'outline', rotate: 45 } },
      { key: 'B', label: 'Segitiga luar kosong diputar 45°, segienam dalam hitam solid', glyph: { shape: 'triangle', fill: 'outline', innerShape: 'hexagon', innerFill: 'solid', rotate: 45 } },
      { key: 'C', label: 'Segitiga luar hitam solid tanpa rotasi (0°), segienam dalam kosong', glyph: { shape: 'triangle', fill: 'solid', innerShape: 'hexagon', innerFill: 'outline', rotate: 0 } },
      { key: 'D', label: 'Segienam luar hitam solid diputar 45°, segitiga dalam kosong', glyph: { shape: 'hexagon', fill: 'solid', innerShape: 'triangle', innerFill: 'outline', rotate: 45 } },
      { key: 'E', label: 'Segitiga luar arsir diputar 45°, segienam dalam kosong', glyph: { shape: 'triangle', fill: 'striped', innerShape: 'hexagon', innerFill: 'outline', rotate: 45 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Transformasi pada pasangan kiri melakukan 3 hal sekaligus: (1) Menukar bentuk luar dan bentuk dalam (Segitiga jadi di luar, Segienam jadi di dalam); (2) Menukar warna isian (luar jadi solid, dalam jadi kosong); (3) Memutar keseluruhan bangun sebesar 45° searah jarum jam.',
  },
  {
    pack: 3,
    orderNumber: 64,
    subTopic: 'Analogi Gambar',
    prompt: 'Tentukan gambar yang paling tepat mengisi tanda tanya (?) sesuai pola analogi pasangan gambar kiri:',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'circle', fill: 'striped', arrowDeg: 45, bars: 4 },
        { shape: 'circle', fill: 'solid', arrowDeg: 225, bars: 2 },
        { shape: 'pentagon', fill: 'striped', arrowDeg: 135, bars: 3 },
        id
      ),
    options: [
      { key: 'A', label: 'Segilima hitam solid, panah ke 315° (kiri-atas), 1 garis', glyph: { shape: 'pentagon', fill: 'solid', arrowDeg: 315, bars: 1 } },
      { key: 'B', label: 'Segilima hitam solid, panah ke 315° (kiri-atas), 2 garis', glyph: { shape: 'pentagon', fill: 'solid', arrowDeg: 315, bars: 2 } },
      { key: 'C', label: 'Segilima kosong, panah ke 315° (kiri-atas), 1 garis', glyph: { shape: 'pentagon', fill: 'outline', arrowDeg: 315, bars: 1 } },
      { key: 'D', label: 'Segilima hitam solid, panah ke 225° (kiri-bawah), 1 garis', glyph: { shape: 'pentagon', fill: 'solid', arrowDeg: 225, bars: 1 } },
      { key: 'E', label: 'Segienam hitam solid, panah ke 315° (kiri-atas), 1 garis', glyph: { shape: 'hexagon', fill: 'solid', arrowDeg: 315, bars: 1 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Aturan pasangan kiri: (1) Bentuk tetap; (2) Isian arsir berubah menjadi hitam solid; (3) Panah berputar 180° (135° + 180° = 315°); (4) Jumlah garis berkurang 2 (4 → 2, maka 3 → 1).',
  },
  {
    pack: 3,
    orderNumber: 65,
    subTopic: 'Analogi Gambar',
    prompt: 'Pilihlah jawaban yang paling tepat untuk melengkapi analogi gambar berikut:',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'square', quadrant: 0, dots: 1, arrowDeg: 0 },
        { shape: 'square', quadrant: 1, dots: 3, arrowDeg: 270 },
        { shape: 'square', quadrant: 2, dots: 2, arrowDeg: 90 },
        id
      ),
    options: [
      { key: 'A', label: 'Kuadran kiri-bawah merah, 4 titik sudut, panah ke atas (0°)', glyph: { shape: 'square', quadrant: 3, dots: 4, arrowDeg: 0 } },
      { key: 'B', label: 'Kuadran kiri-bawah merah, 4 titik sudut, panah ke bawah (180°)', glyph: { shape: 'square', quadrant: 3, dots: 4, arrowDeg: 180 } },
      { key: 'C', label: 'Kuadran kanan-atas merah, 4 titik sudut, panah ke atas (0°)', glyph: { shape: 'square', quadrant: 1, dots: 4, arrowDeg: 0 } },
      { key: 'D', label: 'Kuadran kiri-bawah merah, 3 titik sudut, panah ke atas (0°)', glyph: { shape: 'square', quadrant: 3, dots: 3, arrowDeg: 0 } },
      { key: 'E', label: 'Kuadran kiri-atas merah, 4 titik sudut, panah ke atas (0°)', glyph: { shape: 'square', quadrant: 0, dots: 4, arrowDeg: 0 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Tiga transformasi simultan: (1) Kuadran berpindah +1 langkah searah jarum jam (kanan-bawah [2] → kiri-bawah [3]); (2) Jumlah titik sudut bertambah +2 (2 → 4); (3) Panah berputar -90° berlawanan arah jarum jam (90° → 0° mengarah ke atas).',
  },

  // ============================================================================
  // PAKET 4 — FIGURAL RESMI KEMENPANRB 674/2026 (Soal 56 - 65)
  // ============================================================================
  {
    pack: 4,
    orderNumber: 56,
    subTopic: 'Penalaran Matriks',
    prompt: 'Perhatikan matriks gambar 3×3 bergaya standar KemenPANRB berikut. Tentukan gambar yang tepat mengisi sel kosong bertanda tanya (?):',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'circle', fill: 'outline', bars: 1 },
          { shape: 'circle', fill: 'striped', bars: 2 },
          { shape: 'circle', fill: 'solid', bars: 3 },
          { shape: 'triangle', fill: 'outline', bars: 1 },
          { shape: 'triangle', fill: 'striped', bars: 2 },
          { shape: 'triangle', fill: 'solid', bars: 3 },
          { shape: 'square', fill: 'outline', bars: 1 },
          { shape: 'square', fill: 'striped', bars: 2 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Persegi hitam solid dengan 3 garis vertikal', glyph: { shape: 'square', fill: 'solid', bars: 3 } },
      { key: 'B', label: 'Persegi kosong dengan 3 garis vertikal', glyph: { shape: 'square', fill: 'outline', bars: 3 } },
      { key: 'C', label: 'Persegi arsir dengan 2 garis vertikal', glyph: { shape: 'square', fill: 'striped', bars: 2 } },
      { key: 'D', label: 'Lingkaran hitam solid dengan 3 garis vertikal', glyph: { shape: 'circle', fill: 'solid', bars: 3 } },
      { key: 'E', label: 'Segitiga hitam solid dengan 3 garis vertikal', glyph: { shape: 'triangle', fill: 'solid', bars: 3 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Pola baris dan kolom sangat konsisten: (1) Bentuk mengikuti baris (Baris 1: Lingkaran, Baris 2: Segitiga, Baris 3: Persegi); (2) Isian dan jumlah garis mengikuti kolom (Kolom 1: Kosong & 1 garis, Kolom 2: Arsir & 2 garis, Kolom 3: Hitam solid & 3 garis). Jadi sel (?) adalah Persegi hitam solid dengan 3 garis vertikal.',
  },
  {
    pack: 4,
    orderNumber: 57,
    subTopic: 'Penalaran Matriks',
    prompt: 'Amati operasi rotasi berantai dan pergeseran kuadran pada matriks 3×3 berikut. Gambar manakah yang tepat menggantikan tanda tanya (?)?',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'square', quadrant: 0, arrowDeg: 0, dots: 1 },
          { shape: 'square', quadrant: 1, arrowDeg: 90, dots: 2 },
          { shape: 'square', quadrant: 2, arrowDeg: 180, dots: 3 },
          { shape: 'square', quadrant: 3, arrowDeg: 270, dots: 1 },
          { shape: 'square', quadrant: 0, arrowDeg: 0, dots: 2 },
          { shape: 'square', quadrant: 1, arrowDeg: 90, dots: 3 },
          { shape: 'square', quadrant: 2, arrowDeg: 180, dots: 1 },
          { shape: 'square', quadrant: 3, arrowDeg: 270, dots: 2 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Kuadran kiri-atas merah, panah ke atas (0°), 3 titik sudut', glyph: { shape: 'square', quadrant: 0, arrowDeg: 0, dots: 3 } },
      { key: 'B', label: 'Kuadran kanan-atas merah, panah ke kanan (90°), 3 titik sudut', glyph: { shape: 'square', quadrant: 1, arrowDeg: 90, dots: 3 } },
      { key: 'C', label: 'Kuadran kiri-atas merah, panah ke bawah (180°), 3 titik sudut', glyph: { shape: 'square', quadrant: 0, arrowDeg: 180, dots: 3 } },
      { key: 'D', label: 'Kuadran kiri-atas merah, panah ke atas (0°), 1 titik sudut', glyph: { shape: 'square', quadrant: 0, arrowDeg: 0, dots: 1 } },
      { key: 'E', label: 'Kuadran kanan-bawah merah, panah ke atas (0°), 2 titik sudut', glyph: { shape: 'square', quadrant: 2, arrowDeg: 0, dots: 2 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Baca matriks per langkah dari kiri ke kanan, lalu berlanjut ke baris berikutnya: kuadran bergeser +1 searah jarum jam (0→1→2→3→0→1→2→3→0 [kiri-atas]) dan panah berputar +90° bersamaan (0°→90°→180°→270°→0°→90°→180°→270°→0°). Sementara jumlah titik per kolom selalu 1, 2, 3.',
  },
  {
    pack: 4,
    orderNumber: 58,
    subTopic: 'Penalaran Matriks',
    prompt: 'Analisislah penyusunan Latin Square tiga unsur (bentuk luar, bentuk dalam, isian) pada matriks 3×3 berikut untuk menentukan isi sel (?):',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'hexagon', fill: 'outline', innerShape: 'circle', innerFill: 'solid' },
          { shape: 'pentagon', fill: 'outline', innerShape: 'triangle', innerFill: 'striped' },
          { shape: 'diamond', fill: 'outline', innerShape: 'square', innerFill: 'outline' },
          { shape: 'pentagon', fill: 'outline', innerShape: 'square', innerFill: 'striped' },
          { shape: 'diamond', fill: 'outline', innerShape: 'circle', innerFill: 'outline' },
          { shape: 'hexagon', fill: 'outline', innerShape: 'triangle', innerFill: 'solid' },
          { shape: 'diamond', fill: 'outline', innerShape: 'triangle', innerFill: 'outline' },
          { shape: 'hexagon', fill: 'outline', innerShape: 'square', innerFill: 'solid' },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segilima luar kosong, lingkaran dalam arsir', glyph: { shape: 'pentagon', fill: 'outline', innerShape: 'circle', innerFill: 'striped' } },
      { key: 'B', label: 'Segilima luar kosong, lingkaran dalam hitam solid', glyph: { shape: 'pentagon', fill: 'outline', innerShape: 'circle', innerFill: 'solid' } },
      { key: 'C', label: 'Segilima luar kosong, segitiga dalam arsir', glyph: { shape: 'pentagon', fill: 'outline', innerShape: 'triangle', innerFill: 'striped' } },
      { key: 'D', label: 'Segienam luar kosong, lingkaran dalam arsir', glyph: { shape: 'hexagon', fill: 'outline', innerShape: 'circle', innerFill: 'striped' } },
      { key: 'E', label: 'Belah ketupat luar kosong, lingkaran dalam arsir', glyph: { shape: 'diamond', fill: 'outline', innerShape: 'circle', innerFill: 'striped' } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Setiap baris memuat tepat satu Segienam, Segilima, dan Belah Ketupat di bagian luar (baris 3 kurang Segilima); satu Lingkaran, Segitiga, dan Persegi di bagian dalam (baris 3 kurang Lingkaran); serta satu isian Kosong, Solid, dan Arsir di bagian dalam (baris 3 kurang Arsir).',
  },
  {
    pack: 4,
    orderNumber: 59,
    subTopic: 'Penalaran Matriks',
    prompt: 'Temukan aturan selisih jumlah garis dan titik antara kolom pada matriks 3×3 berikut untuk mengisi kotak (?):',
    renderStem: (id) =>
      renderMatrixStemSvg(
        [
          { shape: 'star', fill: 'outline', bars: 4, dots: 1 },
          { shape: 'star', fill: 'outline', bars: 1, dots: 2 },
          { shape: 'star', fill: 'outline', bars: 3, dots: 3 },
          { shape: 'cross', fill: 'outline', bars: 4, dots: 2 },
          { shape: 'cross', fill: 'outline', bars: 2, dots: 2 },
          { shape: 'cross', fill: 'outline', bars: 2, dots: 4 },
          { shape: 'pentagon', fill: 'outline', bars: 3, dots: 1 },
          { shape: 'pentagon', fill: 'outline', bars: 1, dots: 3 },
          null,
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Segilima kosong dengan 2 garis vertikal dan 4 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', bars: 2, dots: 4 } },
      { key: 'B', label: 'Segilima kosong dengan 4 garis vertikal dan 4 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', bars: 4, dots: 4 } },
      { key: 'C', label: 'Segilima kosong dengan 2 garis vertikal dan 2 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', bars: 2, dots: 2 } },
      { key: 'D', label: 'Tanda silang kosong dengan 2 garis vertikal dan 4 titik sudut', glyph: { shape: 'cross', fill: 'outline', bars: 2, dots: 4 } },
      { key: 'E', label: 'Segilima hitam solid dengan 2 garis vertikal dan 4 titik sudut', glyph: { shape: 'pentagon', fill: 'solid', bars: 2, dots: 4 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Aturan antar-kolom pada tiap baris: (1) Garis Kolom 3 = Garis Kolom 1 − Garis Kolom 2 (baris 3: 3 − 1 = 2 garis); (2) Titik Kolom 3 = Titik Kolom 1 + Titik Kolom 2 (baris 3: 1 + 3 = 4 titik); (3) Bingkai baris 3 tetap Segilima kosong.',
  },
  {
    pack: 4,
    orderNumber: 60,
    subTopic: 'Serial Gambar',
    prompt: 'Amati urutan ke-1 hingga ke-4 berikut. Gambar manakah yang melanjutkan pola rotasi dan perubahan bangun pada kotak ke-5 (?)?',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'cross', fill: 'outline', rotate: 0, dots: 1 },
          { shape: 'cross', fill: 'striped', rotate: 45, dots: 2 },
          { shape: 'cross', fill: 'solid', rotate: 0, dots: 3 },
          { shape: 'cross', fill: 'outline', rotate: 45, dots: 4 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Tanda silang arsir tanpa rotasi (0°) dengan 1 titik sudut', glyph: { shape: 'cross', fill: 'striped', rotate: 0, dots: 1 } },
      { key: 'B', label: 'Tanda silang arsir diputar 45° dengan 1 titik sudut', glyph: { shape: 'cross', fill: 'striped', rotate: 45, dots: 1 } },
      { key: 'C', label: 'Tanda silang hitam solid tanpa rotasi (0°) dengan 1 titik sudut', glyph: { shape: 'cross', fill: 'solid', rotate: 0, dots: 1 } },
      { key: 'D', label: 'Tanda silang arsir tanpa rotasi (0°) dengan 4 titik sudut', glyph: { shape: 'cross', fill: 'striped', rotate: 0, dots: 4 } },
      { key: 'E', label: 'Bintang arsir tanpa rotasi (0°) dengan 1 titik sudut', glyph: { shape: 'star', fill: 'striped', rotate: 0, dots: 1 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Tiga pola simultan: (1) Isian bersiklus 3 langkah: Kosong → Arsir → Solid → Kosong → Arsir; (2) Rotasi berselang-seling 0° ↔ 45° sehingga langkah ke-5 kembali 0°; (3) Titik sudut bersiklus 1 → 2 → 3 → 4 → kembali ke 1.',
  },
  {
    pack: 4,
    orderNumber: 61,
    subTopic: 'Serial Gambar',
    prompt: 'Perhatikan perubahan sudut panah dan jumlah garis pada 4 panel seri berikut. Tentukan isi panel ke-5 (?)!',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'diamond', fill: 'outline', arrowDeg: 0, bars: 4 },
          { shape: 'diamond', fill: 'outline', arrowDeg: 315, bars: 3 },
          { shape: 'diamond', fill: 'outline', arrowDeg: 270, bars: 2 },
          { shape: 'diamond', fill: 'outline', arrowDeg: 225, bars: 1 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Belah ketupat, panah ke bawah (180°), 4 garis vertikal', glyph: { shape: 'diamond', fill: 'outline', arrowDeg: 180, bars: 4 } },
      { key: 'B', label: 'Belah ketupat, panah ke bawah (180°), 2 garis vertikal', glyph: { shape: 'diamond', fill: 'outline', arrowDeg: 180, bars: 2 } },
      { key: 'C', label: 'Belah ketupat, panah ke 135°, 4 garis vertikal', glyph: { shape: 'diamond', fill: 'outline', arrowDeg: 135, bars: 4 } },
      { key: 'D', label: 'Belah ketupat, panah ke atas (0°), 4 garis vertikal', glyph: { shape: 'diamond', fill: 'outline', arrowDeg: 0, bars: 4 } },
      { key: 'E', label: 'Persegi, panah ke bawah (180°), 4 garis vertikal', glyph: { shape: 'square', fill: 'outline', arrowDeg: 180, bars: 4 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Panah berputar berlawanan arah jarum jam sebesar -45° setiap panel (0° → 315° → 270° → 225° → 180° tepat ke bawah). Jumlah garis turun 1 dengan siklus 4→3→2→1→4.',
  },
  {
    pack: 4,
    orderNumber: 62,
    subTopic: 'Serial Gambar',
    prompt: 'Tentukan panel ke-5 (?) yang melanjutkan pola kombinasi bentuk luar, bangun dalam, dan kuadran secara konsisten:',
    renderStem: (id) =>
      renderSerialStemSvg(
        [
          { shape: 'triangle', fill: 'outline', innerShape: 'circle', innerFill: 'solid', dots: 1 },
          { shape: 'square', fill: 'outline', innerShape: 'triangle', innerFill: 'striped', dots: 2 },
          { shape: 'pentagon', fill: 'outline', innerShape: 'square', innerFill: 'outline', dots: 3 },
          { shape: 'hexagon', fill: 'outline', innerShape: 'circle', innerFill: 'solid', dots: 4 },
        ],
        id
      ),
    options: [
      { key: 'A', label: 'Bintang 4 titik (8 ruas sisi), segitiga dalam arsir, 1 titik sudut', glyph: { shape: 'star', fill: 'outline', innerShape: 'triangle', innerFill: 'striped', dots: 1 } },
      { key: 'B', label: 'Bintang 4 titik, persegi dalam arsir, 1 titik sudut', glyph: { shape: 'star', fill: 'outline', innerShape: 'square', innerFill: 'striped', dots: 1 } },
      { key: 'C', label: 'Bintang 4 titik, segitiga dalam hitam solid, 1 titik sudut', glyph: { shape: 'star', fill: 'outline', innerShape: 'triangle', innerFill: 'solid', dots: 1 } },
      { key: 'D', label: 'Segilima luar, segitiga dalam arsir, 1 titik sudut', glyph: { shape: 'pentagon', fill: 'outline', innerShape: 'triangle', innerFill: 'striped', dots: 1 } },
      { key: 'E', label: 'Bintang 4 titik, segitiga dalam arsir, 3 titik sudut', glyph: { shape: 'star', fill: 'outline', innerShape: 'triangle', innerFill: 'striped', dots: 3 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Bangun luar meningkat jumlah sisinya (3→4→5→6→bintang 8 sisi). Bangun dalam bersiklus 3: Lingkaran → Segitiga → Persegi → Lingkaran → Segitiga. Isian bangun dalam bersiklus 3: Solid → Arsir → Kosong → Solid → Arsir. Jumlah titik sudut bersiklus 1→2→3→4→1.',
  },
  {
    pack: 4,
    orderNumber: 63,
    subTopic: 'Analogi Gambar',
    prompt: 'Perhatikan hubungan transformasi antara gambar pertama dan kedua pada sisi kiri, lalu terapkan aturan yang sama untuk menentukan (?):',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'pentagon', fill: 'outline', innerShape: 'diamond', innerFill: 'solid', dots: 2 },
        { shape: 'diamond', fill: 'solid', innerShape: 'pentagon', innerFill: 'outline', dots: 4 },
        { shape: 'hexagon', fill: 'outline', innerShape: 'triangle', innerFill: 'solid', dots: 1 },
        id
      ),
    options: [
      { key: 'A', label: 'Segitiga luar hitam solid, segienam dalam kosong, 3 titik sudut', glyph: { shape: 'triangle', fill: 'solid', innerShape: 'hexagon', innerFill: 'outline', dots: 3 } },
      { key: 'B', label: 'Segitiga luar kosong, segienam dalam hitam solid, 3 titik sudut', glyph: { shape: 'triangle', fill: 'outline', innerShape: 'hexagon', innerFill: 'solid', dots: 3 } },
      { key: 'C', label: 'Segitiga luar hitam solid, segienam dalam kosong, 2 titik sudut', glyph: { shape: 'triangle', fill: 'solid', innerShape: 'hexagon', innerFill: 'outline', dots: 2 } },
      { key: 'D', label: 'Segienam luar hitam solid, segitiga dalam kosong, 3 titik sudut', glyph: { shape: 'hexagon', fill: 'solid', innerShape: 'triangle', innerFill: 'outline', dots: 3 } },
      { key: 'E', label: 'Segitiga luar arsir, segienam dalam kosong, 3 titik sudut', glyph: { shape: 'triangle', fill: 'striped', innerShape: 'hexagon', innerFill: 'outline', dots: 3 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Pasangan kiri menukar posisi bentuk luar dan dalam (luar menjadi solid, dalam menjadi kosong) serta menambah +2 titik sudut (2→4, maka 1→3). Diterapkan ke Segienam luar kosong + Segitiga dalam solid + 1 titik → menjadi Segitiga luar solid + Segienam dalam kosong + 3 titik.',
  },
  {
    pack: 4,
    orderNumber: 64,
    subTopic: 'Analogi Gambar',
    prompt: 'Pilihlah gambar yang tepat untuk melengkapi pasangan analogi visual berikut:',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'square', quadrant: 3, arrowDeg: 45, bars: 1 },
        { shape: 'square', quadrant: 1, arrowDeg: 225, bars: 3 },
        { shape: 'square', quadrant: 0, arrowDeg: 135, bars: 2 },
        id
      ),
    options: [
      { key: 'A', label: 'Kuadran kanan-bawah merah, panah ke 315° (kiri-atas), 4 garis', glyph: { shape: 'square', quadrant: 2, arrowDeg: 315, bars: 4 } },
      { key: 'B', label: 'Kuadran kiri-bawah merah, panah ke 315° (kiri-atas), 4 garis', glyph: { shape: 'square', quadrant: 3, arrowDeg: 315, bars: 4 } },
      { key: 'C', label: 'Kuadran kanan-bawah merah, panah ke 225° (kiri-bawah), 4 garis', glyph: { shape: 'square', quadrant: 2, arrowDeg: 225, bars: 4 } },
      { key: 'D', label: 'Kuadran kanan-bawah merah, panah ke 315° (kiri-atas), 3 garis', glyph: { shape: 'square', quadrant: 2, arrowDeg: 315, bars: 3 } },
      { key: 'E', label: 'Kuadran kanan-atas merah, panah ke 315° (kiri-atas), 4 garis', glyph: { shape: 'square', quadrant: 1, arrowDeg: 315, bars: 4 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Kuadran berpindah secara diagonal/180° (dari kiri-atas [0] ke kanan-bawah [2]), panah berputar 180° (135° → 315°), dan jumlah garis bertambah +2 (2 → 4).',
  },
  {
    pack: 4,
    orderNumber: 65,
    subTopic: 'Analogi Gambar',
    prompt: 'Tentukan gambar hasil transformasi (?) berdasarkan aturan pasangan di sebelah kiri:',
    renderStem: (id) =>
      renderAnalogyStemSvg(
        { shape: 'star', fill: 'striped', rotate: 0, arrowDeg: 90, dots: 4 },
        { shape: 'star', fill: 'outline', rotate: 45, arrowDeg: 0, dots: 2 },
        { shape: 'square', fill: 'striped', rotate: 0, arrowDeg: 180, dots: 3 },
        id
      ),
    options: [
      { key: 'A', label: 'Persegi kosong diputar 45°, panah ke kanan (90°), 1 titik sudut', glyph: { shape: 'square', fill: 'outline', rotate: 45, arrowDeg: 90, dots: 1 } },
      { key: 'B', label: 'Persegi kosong diputar 45°, panah ke kiri (270°), 1 titik sudut', glyph: { shape: 'square', fill: 'outline', rotate: 45, arrowDeg: 270, dots: 1 } },
      { key: 'C', label: 'Persegi arsir diputar 45°, panah ke kanan (90°), 1 titik sudut', glyph: { shape: 'square', fill: 'striped', rotate: 45, arrowDeg: 90, dots: 1 } },
      { key: 'D', label: 'Persegi kosong tanpa rotasi (0°), panah ke kanan (90°), 1 titik sudut', glyph: { shape: 'square', fill: 'outline', rotate: 0, arrowDeg: 90, dots: 1 } },
      { key: 'E', label: 'Persegi kosong diputar 45°, panah ke kanan (90°), 2 titik sudut', glyph: { shape: 'square', fill: 'outline', rotate: 45, arrowDeg: 90, dots: 2 } },
    ],
    correctKey: 'A',
    explanation: 'Kunci Jawaban: A. Pasangan kiri melakukan: (1) Hapus arsiran menjadi kosong (outline); (2) Putar bangun +45°; (3) Putar panah -90° berlawanan arah jarum jam (180° → 90°); (4) Kurangi 2 titik sudut (3 → 1).',
  },
];

export function renderNumberMatrixSvg(cells: Array<number | string | null>): string {
  const cellSize = 88;
  const gap = 8;
  const pad = 14;
  const width = pad * 2 + cellSize * 3 + gap * 2;
  const height = width;

  let body = `<rect width="${width}" height="${height}" fill="${PAPER}" stroke="${INK}" stroke-width="2.5" />`;
  for (let i = 0; i < 9; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const x = pad + col * (cellSize + gap);
    const y = pad + row * (cellSize + gap);
    const val = cells[i];
    const isMissing = val === null || val === '?';

    body += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="#ffffff" stroke="${isMissing ? ACCENT : LINE}" stroke-width="${isMissing ? 2.5 : 1.8}" ${isMissing ? 'stroke-dasharray="5 4"' : ''} />`;
    body += `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 10}" text-anchor="middle" font-family="Georgia, serif" font-size="${isMissing ? 34 : 28}" font-weight="bold" fill="${isMissing ? ACCENT : INK}">${isMissing ? '?' : String(val)}</text>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${body}</svg>`;
}

export function generateNumberMatrixAssets(): Record<'q47' | 'q48', string> {
  const outDir = path.join(process.cwd(), 'public/images/skd-2026');
  fs.mkdirSync(outDir, { recursive: true });

  // Q47: (Col 1 * Col 2) - (Col 1 + Col 2) = Col 3
  // Row 1: (5 * 4) - (5 + 4) = 20 - 9 = 11
  // Row 2: (6 * 5) - (6 + 5) = 30 - 11 = 19
  // Row 3: (7 * 6) - (7 + 6) = 42 - 13 = 29
  const q47File = 'p4-q47-stem.svg';
  fs.writeFileSync(
    path.join(outDir, q47File),
    renderNumberMatrixSvg([5, 4, 11, 6, 5, 19, 7, 6, null]),
    'utf-8'
  );

  // Q48: (Top * Middle) + Bottom? Or (Row1 + Row2) * 2 = Row3?
  // Let's use clean column rule: (Col 1)^2 - Col 2 = Col 3
  // Row 1: 4^2 - 3 = 13
  // Row 2: 5^2 - 7 = 18
  // Row 3: 6^2 - 9 = 27
  const q48File = 'p4-q48-stem.svg';
  fs.writeFileSync(
    path.join(outDir, q48File),
    renderNumberMatrixSvg([4, 3, 13, 5, 7, 18, 6, 9, null]),
    'utf-8'
  );

  return {
    q47: `/images/skd-2026/${q47File}`,
    q48: `/images/skd-2026/${q48File}`,
  };
}

const KEYS: Array<'A' | 'B' | 'C' | 'D' | 'E'> = ['A', 'B', 'C', 'D', 'E'];

export function generateFiguralAssetsAndSpecs(): Record<1 | 2 | 3 | 4, FiguralQuestionSpec[]> {
  const outDir = path.join(process.cwd(), 'public/images/skd-2026');
  fs.mkdirSync(outDir, { recursive: true });

  const grouped: Record<1 | 2 | 3 | 4, FiguralQuestionSpec[]> = { 1: [], 2: [], 3: [], 4: [] };

  for (let idx = 0; idx < PUZZLES.length; idx++) {
    const p = PUZZLES[idx];
    const baseName = `p${p.pack}-q${p.orderNumber}`;
    const stemId = `skd26-${baseName}-stem`;
    const stemFile = `${baseName}-stem.svg`;
    fs.writeFileSync(path.join(outDir, stemFile), p.renderStem(stemId), 'utf-8');

    // Deterministic rotation of options so correct keys distribute evenly across A-E
    const shift = (p.pack * 2 + p.orderNumber + idx) % 5;
    const rotated = p.options.map((_, i) => p.options[(i + shift) % 5]);
    const newCorrectIdx = rotated.findIndex((o) => o.key === p.correctKey);
    const newCorrectKey = KEYS[newCorrectIdx];

    const options = rotated.map((opt, i) => {
      const assignedKey = KEYS[i];
      const optFile = `${baseName}-opt-${assignedKey.toLowerCase()}.svg`;
      const optId = `skd26-${baseName}-${assignedKey.toLowerCase()}`;
      fs.writeFileSync(path.join(outDir, optFile), renderOptionSvg(opt.glyph, optId), 'utf-8');
      return {
        key: assignedKey,
        text: `Opsi ${assignedKey}: ${opt.label}`,
        imageUrl: `/images/skd-2026/${optFile}`,
        score: assignedKey === newCorrectKey ? 5 : 0,
      };
    });

    const explanation = p.explanation.replace(
      /^Kunci Jawaban: [A-E]\./,
      `Kunci Jawaban: ${newCorrectKey}.`
    );

    grouped[p.pack].push({
      pack: p.pack,
      orderNumber: p.orderNumber,
      subTopic: p.subTopic,
      text: p.prompt,
      imageUrl: `/images/skd-2026/${stemFile}`,
      explanation,
      options,
    });
  }

  return grouped;
}

if (require.main === module) {
  const result = generateFiguralAssetsAndSpecs();
  const numMatrices = generateNumberMatrixAssets();
  console.log(
    `Generated SVG assets: Pack 1 (${result[1].length}), Pack 2 (${result[2].length}), Pack 3 (${result[3].length}), Pack 4 (${result[4].length}) figural + number matrices (${Object.keys(numMatrices).length}).`
  );
}
