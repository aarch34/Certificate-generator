'use client';

import React, { forwardRef } from 'react';

// Native size of the Canva participation certificate (US Letter landscape, 1056 x 816).
export const CERTIFICATE_WIDTH = 1056;
export const CERTIFICATE_HEIGHT = 816;
export const CERTIFICATE_PRINT_AREA_ID = 'chess-certificate-print-area';

export interface CertificateTemplateProps {
  name: string;
  category: string;
  scale?: number;
  fontStyle?: 'script' | 'serif' | 'cinzel';
}

// Capitalise the first letter of every word, whatever case the participant typed.
export const formatDisplayName = (rawName: string) => {
  if (!rawName) return 'Your Name';
  return rawName
    .trim()
    .split(/\s+/)
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ''))
    .join(' ');
};

export const CertificateTemplate = forwardRef<HTMLDivElement, CertificateTemplateProps>(
  ({ name, category, scale = 1, fontStyle = 'script' }, ref) => {
    const displayName = formatDisplayName(name);
    const length = displayName.length;

    // Shrink long names so they stay on one line inside the name area.
    let nameFontSize = fontStyle === 'script' ? 64 : 46;
    if (length > 32) nameFontSize = fontStyle === 'script' ? 40 : 30;
    else if (length > 24) nameFontSize = fontStyle === 'script' ? 48 : 36;
    else if (length > 18) nameFontSize = fontStyle === 'script' ? 56 : 40;

    const fontFamily =
      fontStyle === 'serif'
        ? 'var(--font-playfair), Georgia, serif'
        : fontStyle === 'cinzel'
          ? 'var(--font-cinzel), serif'
          : 'var(--font-great-vibes), cursive';

    return (
      <div
        className="relative overflow-hidden select-none bg-black shadow-2xl transition-all duration-300 rounded-lg"
        style={{
          width: `${CERTIFICATE_WIDTH * scale}px`,
          height: `${CERTIFICATE_HEIGHT * scale}px`,
          margin: '0 auto',
        }}
      >
        {/* Printable area, always laid out at full size and scaled down for preview */}
        <div
          ref={ref}
          id={CERTIFICATE_PRINT_AREA_ID}
          className="relative bg-black"
          style={{
            width: `${CERTIFICATE_WIDTH}px`,
            height: `${CERTIFICATE_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {/* Canva certificate background (name and category areas left blank) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/chess-participation-certificate.jpg"
            alt="PHF Nagaprakash Memorial Chess Tournament participation certificate"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Participant name, between "proudly presented to" and the event line */}
          <div
            className="absolute flex items-center justify-center text-center pointer-events-none"
            style={{ left: '170px', width: '716px', top: '352px', height: '72px' }}
          >
            <span
              style={{
                fontFamily,
                fontSize: `${nameFontSize}px`,
                lineHeight: 1.1,
                color: '#e0ba7a',
                whiteSpace: 'nowrap',
                textShadow: '0 2px 6px rgba(0, 0, 0, 0.6)',
              }}
            >
              {displayName}
            </span>
          </div>

          {/* Gold rule under the name, matching the certificate's other rules */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: '298px',
              width: '460px',
              top: '426px',
              height: '1.5px',
              background: 'linear-gradient(90deg, transparent, #e0ba7a 15%, #e0ba7a 85%, transparent)',
            }}
          />

          {/* Category line */}
          <div
            className="absolute flex items-center justify-center text-center pointer-events-none"
            style={{ left: '170px', width: '716px', top: '434px', height: '30px' }}
          >
            <span
              style={{
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontSize: '20px',
                color: '#e8ddc2',
                whiteSpace: 'nowrap',
              }}
            >
              for participating in the{' '}
              <span style={{ fontWeight: 700, color: '#e0ba7a' }}>{category}</span> category
            </span>
          </div>
        </div>
      </div>
    );
  }
);

CertificateTemplate.displayName = 'CertificateTemplate';
export default CertificateTemplate;
