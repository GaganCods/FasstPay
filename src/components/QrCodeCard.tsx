import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { APP_CONFIG } from '../lib/config';

interface QrCodeCardProps {
  url?: string;
  label?: string;
  size?: number;
}

export default function QrCodeCard({
  url = APP_CONFIG.RETAILER_APP_URL,
  label = 'Scan to download Retailer App',
  size = 180,
}: QrCodeCardProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: 'svg',
      width: size,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#17366B',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (active) {
          setSvgMarkup(svg);
          setHasError(false);
        }
      })
      .catch(() => {
        if (active) setHasError(true);
      });
    return () => {
      active = false;
    };
  }, [url, size]);

  return (
    <div className="inline-flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-soft">
      <div
        className="flex items-center justify-center overflow-hidden rounded-xl bg-white p-2 border border-[#F1F5F9]"
        style={{ width: size, height: size }}
        aria-label={`QR code linking to ${url}`}
      >
        {svgMarkup ? (
          <div
            className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : hasError ? (
          <span className="px-3 text-center text-xs text-[#64748B]">
            QR unavailable. Use the Google Play button.
          </span>
        ) : (
          <div className="h-full w-full animate-pulse rounded-lg bg-[#F1F5F9]" />
        )}
      </div>
      <p className="mt-3 text-center text-xs font-semibold text-[#17366B]">{label}</p>
      <p className="mt-0.5 text-center text-[0.68rem] text-[#64748B]">Google Play Store</p>
    </div>
  );
}
