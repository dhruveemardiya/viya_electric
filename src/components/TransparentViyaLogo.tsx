import { useEffect, useState } from 'react';

const SOURCE_LOGO_SRC = '/assets/viya/viya-logo-white-bg.png';
let cachedTransparentUrl: string | null = null;
let pendingPromise: Promise<string> | null = null;

function buildTransparentLogo(): Promise<string> {
  if (cachedTransparentUrl) return Promise.resolve(cachedTransparentUrl);
  if (pendingPromise) return pendingPromise;

  pendingPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) {
          resolve(SOURCE_LOGO_SRC);
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(SOURCE_LOGO_SRC);
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const isNearWhite = (idx: number) => {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          return r >= 232 && g >= 232 && b >= 232;
        };

        // Flood-fill from outer border pixels so interior white letters ("IYA") stay crisp white
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const enqueue = (x: number, y: number) => {
          const pos = y * w + x;
          if (visited[pos]) return;
          const idx = pos * 4;
          if (!isNearWhite(idx)) return;
          visited[pos] = 1;
          queue[tail++] = pos;
        };

        for (let x = 0; x < w; x++) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (head < tail) {
          const pos = queue[head++];
          const idx = pos * 4;
          data[idx + 3] = 0;

          const x = pos % w;
          const y = (pos - x) / w;
          if (x > 0) enqueue(x - 1, y);
          if (x + 1 < w) enqueue(x + 1, y);
          if (y > 0) enqueue(x, y - 1);
          if (y + 1 < h) enqueue(x, y + 1);
        }

        ctx.putImageData(imageData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        cachedTransparentUrl = dataUrl;
        resolve(dataUrl);
      } catch {
        resolve(SOURCE_LOGO_SRC);
      }
    };
    img.onerror = () => resolve(SOURCE_LOGO_SRC);
    img.src = SOURCE_LOGO_SRC;
  });

  return pendingPromise;
}

export function useTransparentViyaLogo(): string {
  const [src, setSrc] = useState<string>(
    cachedTransparentUrl || SOURCE_LOGO_SRC
  );

  useEffect(() => {
    let active = true;
    buildTransparentLogo().then((url) => {
      if (active) setSrc(url);
    });
    return () => {
      active = false;
    };
  }, []);

  return src;
}

export function TransparentViyaLogo({
  alt = 'Viya Electric Private Limited',
  className = '',
  onLoad,
  style,
}: {
  alt?: string;
  className?: string;
  onLoad?: () => void;
  style?: React.CSSProperties;
}) {
  const src = useTransparentViyaLogo();

  return (
    <img
      src={src}
      alt={alt}
      onLoad={onLoad}
      style={style}
      className={className}
    />
  );
}
