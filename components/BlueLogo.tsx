"use client";

import { useEffect, useRef, useState } from "react";

export default function BlueLogo({ className }: { className?: string }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const img = new window.Image();
    img.src = "/logo.png";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const px = imageData.data;

      for (let i = 0; i < px.length; i += 4) {
        const luminance = px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114;
        const t = luminance / 255; // 0 = black, 1 = white
        px[i]     = 0;                            // R
        px[i + 1] = 0;                            // G
        px[i + 2] = 255;                          // B → #0000ff
        px[i + 3] = Math.round((1 - t) * px[i + 3]); // dark = opaque, light = transparent
      }

      ctx.putImageData(imageData, 0, 0);
      setSrc(canvas.toDataURL());
    };
  }, []);

  if (!src) return <div className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="Blue Brother" className={className} />;
}
