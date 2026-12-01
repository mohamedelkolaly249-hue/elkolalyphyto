import React from 'react';

export const UniversityCrests: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const dim =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-16 w-16' : 'h-12 w-12';

  const logos = [
    { src: 'assets/logos/faculty-pharmacy-logo.png', alt: 'Faculty of Pharmacy — Mansoura National University' },
    { src: 'assets/logos/mnu-logo.png', alt: 'Mansoura National University' },
    { src: 'assets/logos/pharmacognosy-dept-logo.png', alt: 'Pharmacognosy Department' },
  ];

  return (
    <div className="flex items-center gap-2.5 sm:gap-3.5">
      {logos.map((logo) => (
        <div
          key={logo.src}
          className={`${dim} shrink-0 overflow-hidden rounded-full border border-[#D4AF37]/70 bg-white p-0.5 shadow-[0_0_16px_rgba(212,175,55,0.2)]`}
          title={logo.alt}
        >
          <img
            src={logo.src}
            alt={logo.alt}
            className="h-full w-full rounded-full object-cover"
          />
        </div>
      ))}
    </div>
  );
};
