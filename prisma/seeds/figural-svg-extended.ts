import fs from 'node:fs';
import path from 'node:path';
import {
  CellGlyph,
  FillKind,
  ShapeKind,
  renderAnalogyStemSvg,
  renderMatrixStemSvg,
  renderOptionSvg,
  renderSerialStemSvg,
} from './figural-svg-generator';

export type ExtendedFiguralPackKey = 'skd1' | 'skd2' | 'medium' | 'hard' | 'tiu60';

export interface ExtendedFiguralQuestionSpec {
  packKey: ExtendedFiguralPackKey;
  orderNumber: number;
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

const KEYS: Array<'A' | 'B' | 'C' | 'D' | 'E'> = ['A', 'B', 'C', 'D', 'E'];

const SHAPE_LABEL: Record<ShapeKind, string> = {
  circle: 'Lingkaran',
  triangle: 'Segitiga',
  square: 'Persegi',
  diamond: 'Belah ketupat',
  pentagon: 'Segilima',
  hexagon: 'Segienam',
  star: 'Bintang',
  cross: 'Tanda silang',
};

const FILL_LABEL: Record<FillKind, string> = {
  outline: 'polos',
  striped: 'arsir',
  solid: 'hitam penuh',
};

function describeGlyph(g: CellGlyph): string {
  const parts: string[] = [`${SHAPE_LABEL[g.shape]} ${FILL_LABEL[g.fill ?? 'outline']}`];
  if (typeof g.rotate === 'number' && g.rotate % 360 !== 0) {
    parts.push(`rotasi ${((g.rotate % 360) + 360) % 360}°`);
  }
  if (typeof g.dots === 'number' && g.dots > 0) {
    parts.push(`${g.dots} titik`);
  }
  if (typeof g.bars === 'number' && g.bars > 0) {
    parts.push(`${g.bars} garis`);
  }
  if (typeof g.arrowDeg === 'number') {
    parts.push(`panah ${((g.arrowDeg % 360) + 360) % 360}°`);
  }
  if (typeof g.quadrant === 'number') {
    parts.push(`kuadran ${((g.quadrant % 4) + 4) % 4 + 1}`);
  }
  if (g.innerShape) {
    parts.push(`inti ${SHAPE_LABEL[g.innerShape].toLowerCase()} ${FILL_LABEL[g.innerFill ?? 'outline']}`);
  }
  return parts.join(', ');
}

interface PackPalette {
  packKey: ExtendedFiguralPackKey;
  packLabel: string;
  startOrder: number;
  shapes: [ShapeKind, ShapeKind, ShapeKind];
  altShapes: [ShapeKind, ShapeKind, ShapeKind];
  innerShapes: [ShapeKind, ShapeKind, ShapeKind];
  fills: [FillKind, FillKind, FillKind];
  baseAngle: number;
  stepAngle: number;
  seedOffset: number;
}

const PACK_CONFIGS: PackPalette[] = [
  {
    packKey: 'skd1',
    packLabel: 'Mastery 110',
    startOrder: 56,
    shapes: ['hexagon', 'diamond', 'circle'],
    altShapes: ['pentagon', 'triangle', 'square'],
    innerShapes: ['circle', 'square', 'diamond'],
    fills: ['outline', 'striped', 'solid'],
    baseAngle: 0,
    stepAngle: 90,
    seedOffset: 11,
  },
  {
    packKey: 'skd2',
    packLabel: 'Akbar Paket 2',
    startOrder: 56,
    shapes: ['pentagon', 'square', 'star'],
    altShapes: ['hexagon', 'circle', 'triangle'],
    innerShapes: ['diamond', 'triangle', 'circle'],
    fills: ['striped', 'solid', 'outline'],
    baseAngle: 45,
    stepAngle: 90,
    seedOffset: 23,
  },
  {
    packKey: 'medium',
    packLabel: 'Level Medium',
    startOrder: 56,
    shapes: ['triangle', 'hexagon', 'cross'],
    altShapes: ['diamond', 'pentagon', 'square'],
    innerShapes: ['star', 'circle', 'square'],
    fills: ['solid', 'outline', 'striped'],
    baseAngle: 90,
    stepAngle: 45,
    seedOffset: 37,
  },
  {
    packKey: 'hard',
    packLabel: 'Level Hard HOTS',
    startOrder: 56,
    shapes: ['star', 'pentagon', 'diamond'],
    altShapes: ['cross', 'hexagon', 'triangle'],
    innerShapes: ['triangle', 'diamond', 'star'],
    fills: ['outline', 'solid', 'striped'],
    baseAngle: 135,
    stepAngle: 45,
    seedOffset: 53,
  },
  {
    packKey: 'tiu60',
    packLabel: 'Drill Intensif TIU',
    startOrder: 51,
    shapes: ['square', 'star', 'hexagon'],
    altShapes: ['circle', 'cross', 'pentagon'],
    innerShapes: ['square', 'star', 'triangle'],
    fills: ['striped', 'outline', 'solid'],
    baseAngle: 180,
    stepAngle: 90,
    seedOffset: 71,
  },
];

interface RawPuzzle {
  subTopic: 'Penalaran Matriks' | 'Serial Gambar' | 'Analogi Gambar';
  prompt: string;
  renderStem: (idPrefix: string) => string;
  correct: CellGlyph;
  distractors: [CellGlyph, CellGlyph, CellGlyph, CellGlyph];
  explanation: string;
}

function buildTenPuzzlesForPack(cfg: PackPalette): RawPuzzle[] {
  const [s0, s1, s2] = cfg.shapes;
  const [a0, a1, a2] = cfg.altShapes;
  const [i0, i1, i2] = cfg.innerShapes;
  const [f0, f1, f2] = cfg.fills;
  const bAng = cfg.baseAngle;
  const step = cfg.stepAngle;

  const puzzles: RawPuzzle[] = [];

  // 1. Penalaran Matriks — Latin Square bentuk + arsiran + jumlah titik
  {
    const cells: Array<CellGlyph | null> = [
      { shape: s0, fill: f0, dots: 1 },
      { shape: s1, fill: f1, dots: 2 },
      { shape: s2, fill: f2, dots: 3 },
      { shape: s1, fill: f2, dots: 2 },
      { shape: s2, fill: f0, dots: 3 },
      { shape: s0, fill: f1, dots: 1 },
      { shape: s2, fill: f1, dots: 3 },
      { shape: s0, fill: f2, dots: 1 },
      null,
    ];
    const correct: CellGlyph = { shape: s1, fill: f0, dots: 2 };
    puzzles.push({
      subTopic: 'Penalaran Matriks',
      prompt: `[${cfg.packLabel}] Amati matriks figural 3×3 berikut. Tentukan gambar yang tepat untuk melengkapi kotak bertanda tanya (?) berdasarkan keteraturan bentuk, pola arsiran, dan jumlah titik di setiap baris maupun kolom.`,
      renderStem: (id) => renderMatrixStemSvg(cells, id),
      correct,
      distractors: [
        { shape: s1, fill: f1, dots: 2 },
        { shape: s1, fill: f0, dots: 3 },
        { shape: s0, fill: f0, dots: 2 },
        { shape: s2, fill: f0, dots: 1 },
      ],
      explanation: `Kunci Jawaban: X. Setiap baris dan kolom memuat tepat satu ${SHAPE_LABEL[s0].toLowerCase()}, ${SHAPE_LABEL[s1].toLowerCase()}, dan ${SHAPE_LABEL[s2].toLowerCase()} dengan pola arsiran ${FILL_LABEL[f0]}, ${FILL_LABEL[f1]}, ${FILL_LABEL[f2]} serta jumlah titik 1, 2, dan 3 tanpa pengulangan. Baris ke-3 baru memiliki ${SHAPE_LABEL[s2].toLowerCase()} (3 titik, ${FILL_LABEL[f1]}) dan ${SHAPE_LABEL[s0].toLowerCase()} (1 titik, ${FILL_LABEL[f2]}), sehingga sel terakhir adalah ${describeGlyph(correct)}.`,
    });
  }

  // 2. Penalaran Matriks — Rotasi panah + jumlah batang (bars)
  {
    const r0 = bAng % 360;
    const r1 = (bAng + 90) % 360;
    const r2 = (bAng + 180) % 360;
    const r3 = (bAng + 270) % 360;
    const cells: Array<CellGlyph | null> = [
      { shape: a0, fill: f0, arrowDeg: r0, bars: 1 },
      { shape: a0, fill: f0, arrowDeg: r1, bars: 2 },
      { shape: a0, fill: f0, arrowDeg: r2, bars: 3 },
      { shape: a1, fill: f1, arrowDeg: r1, bars: 2 },
      { shape: a1, fill: f1, arrowDeg: r2, bars: 3 },
      { shape: a1, fill: f1, arrowDeg: r3, bars: 4 },
      { shape: a2, fill: f2, arrowDeg: r2, bars: 3 },
      { shape: a2, fill: f2, arrowDeg: r3, bars: 4 },
      null,
    ];
    const correct: CellGlyph = { shape: a2, fill: f2, arrowDeg: r0, bars: 1 };
    puzzles.push({
      subTopic: 'Penalaran Matriks',
      prompt: `[${cfg.packLabel}] Perhatikan arah panah dan garis penanda pada matriks 3×3 di bawah ini. Gambar manakah yang paling konsisten mengisi posisi (?)?`,
      renderStem: (id) => renderMatrixStemSvg(cells, id),
      correct,
      distractors: [
        { shape: a2, fill: f2, arrowDeg: r1, bars: 1 },
        { shape: a2, fill: f2, arrowDeg: r0, bars: 2 },
        { shape: a2, fill: f1, arrowDeg: r0, bars: 1 },
        { shape: a1, fill: f2, arrowDeg: r0, bars: 1 },
      ],
      explanation: `Kunci Jawaban: X. Dalam tiap baris, bentuk luar dan arsiran tetap, panah berputar +90° searah jarum jam per kolom, sedangkan jumlah garis bertambah +1 secara siklik (1→2→3→4→1). Pada baris ke-3 (${SHAPE_LABEL[a2]} ${FILL_LABEL[f2]}), dari panah ${r3}° dan 4 garis berlanjut ke panah ${r0}° dengan 1 garis.`,
    });
  }

  // 3. Penalaran Matriks — Bentuk luar & bentuk inti bertukar peran (Latin square ganda)
  {
    const cells: Array<CellGlyph | null> = [
      { shape: s0, fill: 'outline', innerShape: i0, innerFill: 'solid' },
      { shape: s1, fill: 'outline', innerShape: i1, innerFill: 'striped' },
      { shape: s2, fill: 'outline', innerShape: i2, innerFill: 'outline' },
      { shape: s2, fill: 'outline', innerShape: i1, innerFill: 'outline' },
      { shape: s0, fill: 'outline', innerShape: i2, innerFill: 'solid' },
      { shape: s1, fill: 'outline', innerShape: i0, innerFill: 'striped' },
      { shape: s1, fill: 'outline', innerShape: i2, innerFill: 'striped' },
      { shape: s2, fill: 'outline', innerShape: i0, innerFill: 'outline' },
      null,
    ];
    const correct: CellGlyph = { shape: s0, fill: 'outline', innerShape: i1, innerFill: 'solid' };
    puzzles.push({
      subTopic: 'Penalaran Matriks',
      prompt: `[${cfg.packLabel}] Analisis hubungan antara bangun luar, bangun inti, serta pola isian inti pada matriks 3×3 berikut untuk menentukan elemen yang hilang pada kotak (?).`,
      renderStem: (id) => renderMatrixStemSvg(cells, id),
      correct,
      distractors: [
        { shape: s0, fill: 'outline', innerShape: i1, innerFill: 'striped' },
        { shape: s0, fill: 'outline', innerShape: i2, innerFill: 'solid' },
        { shape: s1, fill: 'outline', innerShape: i1, innerFill: 'solid' },
        { shape: s0, fill: 'striped', innerShape: i1, innerFill: 'solid' },
      ],
      explanation: `Kunci Jawaban: X. Bangun luar, bangun inti, dan arsiran inti masing-masing muncul tepat sekali di setiap baris dan kolom. Pada baris ke-3 yang belum muncul adalah bangun luar ${SHAPE_LABEL[s0].toLowerCase()}, bangun inti ${SHAPE_LABEL[i1].toLowerCase()}, dan arsiran inti hitam penuh.`,
    });
  }

  // 4. Penalaran Matriks — Pergeseran kuadran + progresi titik
  {
    const cells: Array<CellGlyph | null> = [
      { shape: a0, fill: 'outline', quadrant: 0, dots: 1 },
      { shape: a0, fill: 'outline', quadrant: 1, dots: 2 },
      { shape: a0, fill: 'outline', quadrant: 2, dots: 3 },
      { shape: a1, fill: 'outline', quadrant: 1, dots: 2 },
      { shape: a1, fill: 'outline', quadrant: 2, dots: 3 },
      { shape: a1, fill: 'outline', quadrant: 3, dots: 4 },
      { shape: a2, fill: 'outline', quadrant: 2, dots: 3 },
      { shape: a2, fill: 'outline', quadrant: 3, dots: 4 },
      null,
    ];
    const correct: CellGlyph = { shape: a2, fill: 'outline', quadrant: 0, dots: 1 };
    puzzles.push({
      subTopic: 'Penalaran Matriks',
      prompt: `[${cfg.packLabel}] Setiap sel matriks 3×3 di bawah menunjukkan pergeseran posisi kuadran berarsir merah dan perubahan titik. Tentukan gambar yang mengisi posisi (?).`,
      renderStem: (id) => renderMatrixStemSvg(cells, id),
      correct,
      distractors: [
        { shape: a2, fill: 'outline', quadrant: 1, dots: 1 },
        { shape: a2, fill: 'outline', quadrant: 0, dots: 2 },
        { shape: a1, fill: 'outline', quadrant: 0, dots: 1 },
        { shape: a2, fill: 'striped', quadrant: 0, dots: 1 },
      ],
      explanation: `Kunci Jawaban: X. Ke kanan setiap kolom, kuadran merah bergeser +1 searah jarum jam (0→1→2→3→0) dan jumlah titik naik +1 secara siklik (1→2→3→4→1) sementara bentuk bangun mengikuti baris. Pada baris ke-3 (${SHAPE_LABEL[a2]}), kelanjutannya adalah kuadran 1 dengan 1 titik.`,
    });
  }

  // 5. Serial Gambar — Rotasi bangun + perubahan arsiran siklik 3 langkah
  {
    const frames: CellGlyph[] = [
      { shape: s0, fill: f0, rotate: (bAng) % 360, dots: 1 },
      { shape: s0, fill: f1, rotate: (bAng + step) % 360, dots: 2 },
      { shape: s0, fill: f2, rotate: (bAng + step * 2) % 360, dots: 3 },
      { shape: s0, fill: f0, rotate: (bAng + step * 3) % 360, dots: 4 },
    ];
    const correct: CellGlyph = { shape: s0, fill: f1, rotate: (bAng + step * 4) % 360, dots: 1 };
    puzzles.push({
      subTopic: 'Serial Gambar',
      prompt: `[${cfg.packLabel}] Amati deret empat gambar berikut dari kiri ke kanan. Tentukan gambar kelima (?) yang melanjutkan pola rotasi, arsiran, dan jumlah titik secara tepat.`,
      renderStem: (id) => renderSerialStemSvg(frames, id),
      correct,
      distractors: [
        { shape: s0, fill: f2, rotate: (bAng + step * 4) % 360, dots: 1 },
        { shape: s0, fill: f1, rotate: (bAng + step * 5) % 360, dots: 1 },
        { shape: s0, fill: f1, rotate: (bAng + step * 4) % 360, dots: 2 },
        { shape: s1, fill: f1, rotate: (bAng + step * 4) % 360, dots: 1 },
      ],
      explanation: `Kunci Jawaban: X. Bangun ${SHAPE_LABEL[s0].toLowerCase()} berputar tetap sebesar +${step}° per langkah, arsiran bersiklus 3 pola (${FILL_LABEL[f0]} → ${FILL_LABEL[f1]} → ${FILL_LABEL[f2]}), dan jumlah titik berulang 1→2→3→4→1. Pada frame ke-5 diperoleh ${describeGlyph(correct)}.`,
    });
  }

  // 6. Serial Gambar — Pergeseran kuadran + arah panah berlawanan arah jarum jam
  {
    const frames: CellGlyph[] = [
      { shape: a1, fill: 'outline', quadrant: 0, arrowDeg: 0 },
      { shape: a1, fill: 'outline', quadrant: 1, arrowDeg: 270 },
      { shape: a1, fill: 'outline', quadrant: 2, arrowDeg: 180 },
      { shape: a1, fill: 'outline', quadrant: 3, arrowDeg: 90 },
    ];
    const correct: CellGlyph = { shape: a1, fill: 'outline', quadrant: 0, arrowDeg: 0 };
    // Make frame 5 distinct from frame 1 by adding alternating bars 1,2,3,4 -> 1 or fill alternation!
    frames[0].bars = 1;
    frames[1].bars = 2;
    frames[2].bars = 3;
    frames[3].bars = 4;
    correct.bars = 1;
    correct.fill = 'striped';
    frames[0].fill = 'striped';
    frames[1].fill = 'outline';
    frames[2].fill = 'striped';
    frames[3].fill = 'outline';
    puzzles.push({
      subTopic: 'Serial Gambar',
      prompt: `[${cfg.packLabel}] Perhatikan pergerakan kuadran merah, arah panah, arsiran, dan garis pada rangkaian 4 kotak berikut. Manakah gambar yang menempati posisi ke-5 (?)?`,
      renderStem: (id) => renderSerialStemSvg(frames, id),
      correct,
      distractors: [
        { shape: a1, fill: 'outline', quadrant: 0, arrowDeg: 0, bars: 1 },
        { shape: a1, fill: 'striped', quadrant: 1, arrowDeg: 0, bars: 1 },
        { shape: a1, fill: 'striped', quadrant: 0, arrowDeg: 90, bars: 1 },
        { shape: a1, fill: 'striped', quadrant: 0, arrowDeg: 0, bars: 2 },
      ],
      explanation: `Kunci Jawaban: X. Kuadran bergerak searah jarum jam (1→2→3→4→1), panah berputar berlawanan arah jarum jam -90° (0°→270°→180°→90°→0°), arsiran bergantian arsir–polos, dan garis berulang 1→2→3→4→1. Maka kotak ke-5 adalah ${describeGlyph(correct)}.`,
    });
  }

  // 7. Serial Gambar — Siklus bangun luar & inti bergantian
  {
    const frames: CellGlyph[] = [
      { shape: s0, fill: 'outline', innerShape: i0, innerFill: 'solid', dots: 1 },
      { shape: s1, fill: 'outline', innerShape: i1, innerFill: 'striped', dots: 2 },
      { shape: s2, fill: 'outline', innerShape: i2, innerFill: 'solid', dots: 3 },
      { shape: s0, fill: 'outline', innerShape: i0, innerFill: 'striped', dots: 4 },
    ];
    const correct: CellGlyph = { shape: s1, fill: 'outline', innerShape: i1, innerFill: 'solid', dots: 1 };
    puzzles.push({
      subTopic: 'Serial Gambar',
      prompt: `[${cfg.packLabel}] Rangkaian empat gambar berikut menunjukkan perubahan simultan pada bangun luar, bangun inti, isian inti, serta titik sudut. Tentukan gambar kelima (?) yang paling tepat.`,
      renderStem: (id) => renderSerialStemSvg(frames, id),
      correct,
      distractors: [
        { shape: s1, fill: 'outline', innerShape: i1, innerFill: 'striped', dots: 1 },
        { shape: s2, fill: 'outline', innerShape: i1, innerFill: 'solid', dots: 1 },
        { shape: s1, fill: 'outline', innerShape: i2, innerFill: 'solid', dots: 1 },
        { shape: s1, fill: 'outline', innerShape: i1, innerFill: 'solid', dots: 2 },
      ],
      explanation: `Kunci Jawaban: X. Bangun luar dan inti mengikuti siklus periode 3 (${SHAPE_LABEL[s0]}/${SHAPE_LABEL[i0]} → ${SHAPE_LABEL[s1]}/${SHAPE_LABEL[i1]} → ${SHAPE_LABEL[s2]}/${SHAPE_LABEL[i2]}), warna inti bergantian hitam penuh–arsir, dan titik berulang 1–4. Sehingga langkah ke-5 adalah ${describeGlyph(correct)}.`,
    });
  }

  // 8. Analogi Gambar — Inversi arsiran + rotasi +90° + tambah 1 titik
  {
    const a: CellGlyph = { shape: s0, fill: 'outline', rotate: 0, dots: 1 };
    const b: CellGlyph = { shape: s0, fill: 'solid', rotate: 90, dots: 2 };
    const c: CellGlyph = { shape: a2, fill: 'outline', rotate: 90, dots: 2 };
    const correct: CellGlyph = { shape: a2, fill: 'solid', rotate: 180, dots: 3 };
    puzzles.push({
      subTopic: 'Analogi Gambar',
      prompt: `[${cfg.packLabel}] Tentukan gambar pengganti tanda tanya (?) yang memiliki hubungan transformasi analogis terhadap gambar ketiga sebagaimana gambar pertama berubah menjadi gambar kedua.`,
      renderStem: (id) => renderAnalogyStemSvg(a, b, c, id),
      correct,
      distractors: [
        { shape: a2, fill: 'striped', rotate: 180, dots: 3 },
        { shape: a2, fill: 'solid', rotate: 270, dots: 3 },
        { shape: a2, fill: 'solid', rotate: 180, dots: 2 },
        { shape: s0, fill: 'solid', rotate: 180, dots: 3 },
      ],
      explanation: `Kunci Jawaban: X. Transformasi gambar 1 ke 2 adalah: isian berubah dari polos menjadi hitam penuh, bangun diputar +90°, dan jumlah titik bertambah +1. Menerapkan aturan identik pada gambar 3 (${SHAPE_LABEL[a2]} polos, 90°, 2 titik) menghasilkan ${describeGlyph(correct)}.`,
    });
  }

  // 9. Analogi Gambar — Pertukaran bangun luar ↔ bangun inti + inversi arsiran inti
  {
    const a: CellGlyph = { shape: s1, fill: 'outline', innerShape: i0, innerFill: 'solid' };
    const b: CellGlyph = { shape: i0, fill: 'striped', innerShape: s1, innerFill: 'outline' };
    const c: CellGlyph = { shape: s2, fill: 'outline', innerShape: i2, innerFill: 'solid' };
    const correct: CellGlyph = { shape: i2, fill: 'striped', innerShape: s2, innerFill: 'outline' };
    puzzles.push({
      subTopic: 'Analogi Gambar',
      prompt: `[${cfg.packLabel}] Amati transformasi pertukaran bangun luar dan dalam pada pasangan kiri. Terapkan pola analogi figural yang sama pada gambar kanan untuk mengisi (?).`,
      renderStem: (id) => renderAnalogyStemSvg(a, b, c, id),
      correct,
      distractors: [
        { shape: i2, fill: 'outline', innerShape: s2, innerFill: 'solid' },
        { shape: s2, fill: 'striped', innerShape: i2, innerFill: 'outline' },
        { shape: i2, fill: 'solid', innerShape: s2, innerFill: 'outline' },
        { shape: i2, fill: 'striped', innerShape: s1, innerFill: 'outline' },
      ],
      explanation: `Kunci Jawaban: X. Pada pasangan pertama, bangun luar dan bangun inti bertukar posisi, bangun luar baru menjadi berarsir, dan bangun inti baru menjadi polos. Menerapkannya pada gambar ketiga menghasilkan ${describeGlyph(correct)}.`,
    });
  }

  // 10. Analogi Gambar — Pembalikan panah 180° + pergeseran kuadran diagonal (+2) + tambah 1 garis
  {
    const a: CellGlyph = { shape: a0, fill: 'outline', quadrant: 0, arrowDeg: 45, bars: 1 };
    const b: CellGlyph = { shape: a0, fill: 'outline', quadrant: 2, arrowDeg: 225, bars: 2 };
    const c: CellGlyph = { shape: a1, fill: 'outline', quadrant: 1, arrowDeg: 135, bars: 2 };
    const correct: CellGlyph = { shape: a1, fill: 'outline', quadrant: 3, arrowDeg: 315, bars: 3 };
    puzzles.push({
      subTopic: 'Analogi Gambar',
      prompt: `[${cfg.packLabel}] Identifikasi perubahan kuadran, arah panah, dan garis pada pasangan figural pertama, lalu pilih gambar (?) yang melengkapi analogi pasangan kedua.`,
      renderStem: (id) => renderAnalogyStemSvg(a, b, c, id),
      correct,
      distractors: [
        { shape: a1, fill: 'outline', quadrant: 2, arrowDeg: 315, bars: 3 },
        { shape: a1, fill: 'outline', quadrant: 3, arrowDeg: 225, bars: 3 },
        { shape: a1, fill: 'outline', quadrant: 3, arrowDeg: 315, bars: 2 },
        { shape: a0, fill: 'outline', quadrant: 3, arrowDeg: 315, bars: 3 },
      ],
      explanation: `Kunci Jawaban: X. Transformasi memindahkan kuadran merah secara diagonal (+2 langkah), membalik arah panah 180°, dan menambah 1 garis. Dari kuadran 2, panah 135°, dan 2 garis diperoleh kuadran 4, panah 315°, dan 3 garis.`,
    });
  }

  return puzzles;
}

export function generateExtendedFiguralSpecs(): Record<
  ExtendedFiguralPackKey,
  ExtendedFiguralQuestionSpec[]
> {
  const outDir = path.join(process.cwd(), 'public/images/skd-2026');
  fs.mkdirSync(outDir, { recursive: true });

  const result = {} as Record<ExtendedFiguralPackKey, ExtendedFiguralQuestionSpec[]>;

  for (const cfg of PACK_CONFIGS) {
    const rawList = buildTenPuzzlesForPack(cfg);
    const packSpecs: ExtendedFiguralQuestionSpec[] = [];

    for (let idx = 0; idx < rawList.length; idx++) {
      const p = rawList[idx];
      const orderNumber = cfg.startOrder + idx;
      const baseName = `${cfg.packKey}-q${orderNumber}`;
      const stemId = `skd26-${baseName}-stem`;
      const stemFile = `${baseName}-stem.svg`;

      fs.writeFileSync(path.join(outDir, stemFile), p.renderStem(stemId), 'utf-8');

      // Put correct answer at balanced position across A..E (2 each per 10 questions)
      const correctIdx = (idx + cfg.seedOffset) % 5;
      const glyphs: CellGlyph[] = [];
      let dPtr = 0;
      for (let slot = 0; slot < 5; slot++) {
        if (slot === correctIdx) {
          glyphs.push(p.correct);
        } else {
          glyphs.push(p.distractors[dPtr++]);
        }
      }

      const correctKey = KEYS[correctIdx];
      const options = glyphs.map((glyph, slot) => {
        const assignedKey = KEYS[slot];
        const optFile = `${baseName}-opt-${assignedKey.toLowerCase()}.svg`;
        const optId = `skd26-${baseName}-${assignedKey.toLowerCase()}`;
        fs.writeFileSync(path.join(outDir, optFile), renderOptionSvg(glyph, optId), 'utf-8');
        return {
          key: assignedKey,
          text: `Opsi ${assignedKey}: ${describeGlyph(glyph)}`,
          imageUrl: `/images/skd-2026/${optFile}`,
          score: slot === correctIdx ? 5 : 0,
        };
      });

      const explanation = p.explanation.replace(/^Kunci Jawaban: X\./, `Kunci Jawaban: ${correctKey}.`);

      packSpecs.push({
        packKey: cfg.packKey,
        orderNumber,
        subTopic: p.subTopic,
        text: p.prompt,
        imageUrl: `/images/skd-2026/${stemFile}`,
        explanation,
        options,
      });
    }

    result[cfg.packKey] = packSpecs;
  }

  return result;
}
