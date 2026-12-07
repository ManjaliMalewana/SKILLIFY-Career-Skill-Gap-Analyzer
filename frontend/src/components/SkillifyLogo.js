import React from 'react';

export default function SkillifyLogo({
  size = 36,
  textSize = 22,
  showText = true,
  subtitle,
  textColor = 'var(--text-primary)',
}) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: Math.max(8, Math.round(size * 0.28)),
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          boxShadow: '0 6px 20px rgba(79,70,229,0.4)',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <svg width={Math.round(size * 0.58)} height={Math.round(size * 0.58)} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M6 7.2C6 5.98 7 5 8.22 5h7.56C17 5 18 5.98 18 7.2v1.1h-2.2V7.4H8.2v3.4h6.2c1.99 0 3.6 1.61 3.6 3.6 0 1.99-1.61 3.6-3.6 3.6H6v-2.2h8.4c.77 0 1.4-.63 1.4-1.4 0-.77-.63-1.4-1.4-1.4H8.2C6.99 13 6 12.01 6 10.8V7.2Z" fill="#ffffff"/>
        </svg>
      </div>

      {showText && (
        <div style={{ lineHeight: 1.05 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: textSize, color: textColor, letterSpacing: '-0.01em' }}>
            SKILLIFY
          </div>
          {subtitle ? (
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
