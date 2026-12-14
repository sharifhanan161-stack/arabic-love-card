export const CARD_IMAGE_PATH = '/assets/aistudio/______________324d9d71.png';

export interface CardExportData {
  word: string;
  studentName: string;
  grade: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawFittedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  maxWidth: number,
  initialFontSize: number,
  minFontSize: number,
  fontWeight: number,
  fontFamily: string,
  color: string
) {
  let fontSize = initialFontSize;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.direction = 'rtl';

  ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  while (ctx.measureText(text).width > maxWidth && fontSize > minFontSize) {
    fontSize -= 2;
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  }

  ctx.fillText(text, centerX, centerY, maxWidth);
}

/**
 * Renders the original card artwork together with the student's word,
 * student name, and grade level in their exact non-overlapping positions,
 * then triggers a high-resolution PNG download.
 */
export async function exportCardAsPng({
  word,
  studentName,
  grade,
}: CardExportData): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font loading observer rejects
    }
  }

  const img = await loadImage(CARD_IMAGE_PATH);
  const scale = 4;
  const width = (img.naturalWidth || 339) * scale;
  const height = (img.naturalHeight || 485) * scale;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context unavailable');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, width, height);

  const trimmedWord = word.trim();
  if (trimmedWord.length > 0) {
    drawFittedCenteredText(
      ctx,
      trimmedWord,
      width * 0.5,
      height * 0.678,
      width * 0.6,
      Math.round(width * 0.075),
      Math.round(width * 0.042),
      700,
      '"Cairo", "Tajawal", sans-serif',
      '#023f26'
    );
  }

  const trimmedName = studentName.trim();
  const trimmedGrade = grade.trim();
  const signatureCenterX = width * 0.62;
  const signatureMaxWidth = width * 0.43;

  if (trimmedName.length > 0) {
    drawFittedCenteredText(
      ctx,
      trimmedName,
      signatureCenterX,
      trimmedGrade.length > 0 ? height * 0.761 : height * 0.772,
      signatureMaxWidth,
      Math.round(width * 0.039),
      Math.round(width * 0.024),
      700,
      '"Amiri", "Cairo", serif',
      '#023f26'
    );
  }

  if (trimmedGrade.length > 0) {
    drawFittedCenteredText(
      ctx,
      trimmedGrade,
      signatureCenterX,
      trimmedName.length > 0 ? height * 0.788 : height * 0.772,
      signatureMaxWidth,
      Math.round(width * 0.025),
      Math.round(width * 0.018),
      600,
      '"Cairo", "Tajawal", sans-serif',
      '#2f6b3f'
    );
  }

  const filename = 'بطاقة-حب-للغتي-العربية.png';

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((result) => resolve(result), 'image/png');
  });

  if (blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } else {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
