import React from 'react';

export function SectionIntro({ eyebrow, title, accent, sub, isDark, align = 'center' }) {
  return (
    <div className={`space-y-2 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'text-left max-w-xl'}`}>
      <p className={`section-eyebrow ${align === 'center' ? 'justify-center' : ''}`}>
        <span className={`w-6 h-px inline-block ${isDark ? 'bg-[#D4AF37]' : 'bg-[#8A6D1F]'}`} />
        {eyebrow}
      </p>
      <h2 className={`fluid-section-title ${isDark ? 'text-white' : 'text-stone-900'}`}>
        {title} {accent && <span className="gold-gradient-text">{accent}</span>}
      </h2>
      {sub && (
        <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
          {sub}
        </p>
      )}
    </div>
  );
}

/* Light-theme atmosphere — soft parchment + gold wash (avoids flat white sheet) */
export function LightAtmosphere() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FDFBF7] via-[#F5EDE0] to-[#EDE3D2]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#D4AF37]/12 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-1/3 h-80 w-80 rounded-full bg-[#E09898]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[#9476B0]/08 blur-3xl"
      />
    </>
  );
}
