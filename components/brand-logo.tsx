'use client';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  showTagline?: boolean;
}

/**
 * Custom geometric burgundy monogram + Poppins wordmark for MinderUBI.
 */
export default function BrandLogo({
  tone = 'light',
  showTagline = false,
}: BrandLogoProps) {
  const titleColor = tone === 'dark' ? 'text-white' : 'text-[#111113]';
  const accentColor = tone === 'dark' ? 'text-[#FDA4AF]' : 'text-[#7A1C33]';
  const subColor = tone === 'dark' ? 'text-white/65' : 'text-[#525258]';

  return (
    <div className="inline-flex items-center gap-3">
      <div className="leading-tight">
        <span
          className={`block font-display text-[17px] font-bold tracking-[-0.04em] ${titleColor}`}
        >
          Minder<span className={accentColor}>UBI</span>
        </span>
      </div>
    </div>
  );
}
