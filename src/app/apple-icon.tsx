import { ImageResponse } from 'next/og';

/**
 * iOS home-screen icon. Safari ignores an SVG favicon for apple-touch-icon,
 * so this renders the same "N." mark to PNG at build time — no checked-in
 * binary and no second asset to keep in sync with the brand colours.
 */
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          // Opaque: iOS masks the corners itself and does not honour transparency.
          background: '#08090D',
        }}
      >
        <svg width="132" height="132" viewBox="0 0 64 64">
          <path
            d="M13 42V18l24 24V18"
            fill="none"
            stroke="#B8FF45"
            strokeWidth="7"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <circle cx="49" cy="42" r="6" fill="#7865FF" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
