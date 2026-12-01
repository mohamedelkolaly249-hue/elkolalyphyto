import { SUPERVISION_INFO } from '../data/bilingualData';

export interface CertificatePayload {
  winnerName: string;
  score: number;
  accuracyPct: number;
  bestDecision: string;
  dateLabel?: string;
  /** When 'ar', the certificate is rendered fully in Arabic (no English chrome). */
  lang?: 'en' | 'ar';
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCircularLogo(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  cx: number,
  cy: number,
  r: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = '#D4AF37';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.clip();

  if (img) {
    ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
  }
  ctx.restore();
}

function wrapCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let y = startY;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, y);
      line = words[n] + ' ';
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, y);
  }
  return y;
}

export async function generateCertificateDataUrl(payload: CertificatePayload): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 2400;
  const height = 1700;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unsupported');

  // 1. Deep Emerald & Obsidian Background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#022B25');
  bgGrad.addColorStop(0.5, '#063D32');
  bgGrad.addColorStop(1, '#011B17');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle radial gold ambience
  const rad = ctx.createRadialGradient(width / 2, height / 2, 120, width / 2, height / 2, 1100);
  rad.addColorStop(0, 'rgba(212, 175, 55, 0.12)');
  rad.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, width, height);

  // 2. Warm Ivory Parchment Inner Frame
  const pad = 95;
  ctx.fillStyle = '#FAF4E4';
  ctx.fillRect(pad, pad, width - pad * 2, height - pad * 2);

  // Ornamental Double Gold Borders
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 8;
  ctx.strokeRect(pad - 18, pad - 18, width - (pad - 18) * 2, height - (pad - 18) * 2);

  ctx.strokeStyle = '#063D32';
  ctx.lineWidth = 4;
  ctx.strokeRect(pad + 22, pad + 22, width - (pad + 22) * 2, height - (pad + 22) * 2);

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad + 34, pad + 34, width - (pad + 34) * 2, height - (pad + 34) * 2);

  // Corner gold medallions
  const corners = [
    [pad + 34, pad + 34],
    [width - pad - 34, pad + 34],
    [pad + 34, height - pad - 34],
    [width - pad - 34, height - pad - 34],
  ];
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#D4AF37';
    ctx.fill();
  }

  // 3. Draw Official Logos at Top
  const [facultyLogo, mnuLogo, deptLogo] = await Promise.all([
    loadImage('assets/logos/faculty-pharmacy-logo.png'),
    loadImage('assets/logos/mnu-logo.png'),
    loadImage('assets/logos/pharmacognosy-dept-logo.png'),
  ]);

  drawCircularLogo(ctx, facultyLogo, width / 2 - 210, 240, 66);
  drawCircularLogo(ctx, mnuLogo, width / 2, 240, 72);
  drawCircularLogo(ctx, deptLogo, width / 2 + 210, 240, 66);

  // 4. Department & Event Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#063D32';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  const isAr = payload.lang === 'ar';
  if (!isAr) {
    ctx.fillText(
      'DEPARTMENT OF PHARMACOGNOSY & PHYTOTHERAPY  •  FACULTY OF PHARMACY',
      width / 2,
      365
    );
  }

  ctx.direction = 'rtl';
  ctx.fillStyle = '#8A6914';
  ctx.font = '700 32px "Cairo", sans-serif';
  ctx.fillText(
    'قسم العقاقير — كلية الصيدلة — جامعة المنصورة الأهلية',
    width / 2,
    412
  );
  ctx.direction = 'ltr';

  // Gold divider rule
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 420, 445);
  ctx.lineTo(width / 2 + 420, 445);
  ctx.stroke();

  // 5. Certificate Title
  ctx.fillStyle = '#022B25';
  ctx.font = '700 72px "Cinzel", Georgia, serif';
  if (isAr) {
    ctx.direction = 'rtl';
    ctx.font = '700 66px "Cairo", sans-serif';
    ctx.fillText('شهادة تميّز', width / 2, 535);
    ctx.direction = 'ltr';
  } else {
    ctx.fillText('CERTIFICATE OF EXCELLENCE', width / 2, 535);
  }

  ctx.fillStyle = '#9E7F24';
  ctx.font = '700 34px "Cinzel", Georgia, serif';
  if (isAr) {
    ctx.direction = 'rtl';
    ctx.font = '700 34px "Cairo", sans-serif';
    ctx.fillText('العلاج الغامض — الصيدلي المتمكّن', width / 2, 590);
    ctx.direction = 'ltr';
  } else {
    ctx.fillText('MYSTERY REMEDY — THE MASTER PHARMACIST', width / 2, 590);
  }

  // 6. Presented To
  ctx.fillStyle = '#063D32';
  ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
  if (isAr) {
    ctx.direction = 'rtl';
    ctx.font = '600 30px "Cairo", sans-serif';
    ctx.fillText('تُمنح بكل فخر إلى', width / 2, 680);
    ctx.direction = 'ltr';
  } else {
    ctx.fillText('PROUDLY AWARDED TO', width / 2, 680);
  }

  // Winner Name Banner
  ctx.fillStyle = '#022B25';
  if (isAr) {
    ctx.direction = 'rtl';
    ctx.font = '700 80px "Cairo", sans-serif';
    ctx.fillText(payload.winnerName, width / 2, 785);
    ctx.direction = 'ltr';
  } else {
    ctx.font = '700 84px "Cinzel", Georgia, serif';
    ctx.fillText(payload.winnerName.toUpperCase(), width / 2, 785);
  }

  // Gold underline beneath winner name
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 480, 815);
  ctx.lineTo(width / 2 + 480, 815);
  ctx.stroke();

  // Citation Paragraph
  ctx.fillStyle = '#1E3A34';
  ctx.font = '600 30px "Plus Jakarta Sans", sans-serif';
  wrapCenteredText(
    ctx,
    isAr
      ? 'تقديراً للتفكير الإكلينيكي المتميّز والحكم الآمن تجاه المريض وإتقان موانع الأعشاب والتداخلات الدوائية في تحدي العلاج الغامض للنباتات الطبية.'
      : `For outstanding clinical reasoning, patient-safety judgment, and mastery of herbal contraindications & drug interactions in the Mystery Remedy Phytotherapy Challenge.`,
    width / 2,
    885,
    1700,
    44
  );

  // 7. Score & Metrics Strip
  const boxW = 460;
  const boxH = 125;
  const boxY = 995;
  const metrics = [
    { label: isAr ? 'الدرجة النهائية' : 'FINAL SCORE', value: `${payload.score} ${isAr ? 'نقطة' : 'PTS'}` },
    { label: isAr ? 'الدقة الإكلينيكية' : 'CLINICAL ACCURACY', value: `${payload.accuracyPct}%` },
    { label: isAr ? 'تاريخ المسابقة' : 'EVENT DATE', value: payload.dateLabel ?? 'November 30, 2026' },
  ];

  metrics.forEach((m, idx) => {
    const bx = width / 2 - 740 + idx * 510;
    ctx.fillStyle = '#022B25';
    ctx.fillRect(bx, boxY, boxW, boxH);
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, boxY, boxW, boxH);

    ctx.fillStyle = '#D4AF37';
    if (isAr) ctx.direction = 'rtl';
    ctx.font = isAr ? '700 24px "Cairo", sans-serif' : '700 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(m.label, bx + boxW / 2, boxY + 42);
    ctx.direction = 'ltr';

    ctx.fillStyle = '#FAF4E4';
    ctx.font = '700 36px "Cinzel", Georgia, serif';
    ctx.fillText(m.value, bx + boxW / 2, boxY + 95);
  });

  // 8. Closing Quote
  ctx.fillStyle = '#063D32';
  ctx.font = 'italic 600 34px "Cormorant Garamond", Georgia, serif';
  if (isAr) {
    ctx.direction = 'rtl';
    ctx.font = 'italic 600 34px "Cairo", sans-serif';
    ctx.fillText(
      '«الصيدلي الجيد لا يُقاس بمعرفته أي عشب يختار، بل بمعرفته متى لا يوصي بأي عشب على الإطلاق.»',
      width / 2,
      1205
    );
    ctx.direction = 'ltr';
  } else {
    ctx.fillText(
      '“Being a good pharmacist is not about knowing which herb to choose. It’s about knowing when NOT to recommend one.”',
      width / 2,
      1205
    );
  }

  // 9. Supervision Footer Block (Exact Arabic Names Requested!)
  ctx.fillStyle = 'rgba(6, 61, 50, 0.08)';
  ctx.fillRect(pad + 90, 1265, width - (pad + 90) * 2, 215);
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad + 90, 1265, width - (pad + 90) * 2, 215);

  ctx.direction = 'rtl';
  ctx.fillStyle = '#8A6914';
  ctx.font = '700 28px "Cairo", sans-serif';
  ctx.fillText('تحت إشراف هيئة التدريس بقسم العقاقير', width / 2, 1318);

  ctx.fillStyle = '#022B25';
  ctx.font = '700 40px "Cairo", sans-serif';
  const supLine = SUPERVISION_INFO.supervisors.map((s) => s.nameAr).join('   •   ');
  ctx.fillText(supLine, width / 2, 1385);

  ctx.fillStyle = '#063D32';
  ctx.font = '600 24px "Cairo", sans-serif';
  ctx.fillText(
    'مسابقة العلاج الغامض التعليمية — قسم العقاقير والنباتات الطبية • كارت تعليمي لا يغني عن استشارة الطبيب',
    width / 2,
    1445
  );
  ctx.direction = 'ltr';

  return canvas.toDataURL('image/png');
}
