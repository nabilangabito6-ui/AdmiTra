import React from 'react';

const Logo = ({ 
  size = 'md', 
  showText = true, 
  showTagline = true, 
  tagline = 'PPDB Swasta, Madrasah & Yayasan',
  variant = 'light',
  className = '' 
}) => {
  const sizeMap = {
    sm: { img: 'w-8 h-8', title: 'text-lg', tag: 'text-[9px]' },
    md: { img: 'w-10 h-10', title: 'text-xl', tag: 'text-[10px]' },
    lg: { img: 'w-12 h-12', title: 'text-2xl', tag: 'text-[11px]' },
    xl: { img: 'w-16 h-16', title: 'text-3xl', tag: 'text-xs' }
  };

  const currentSize = sizeMap[size] || sizeMap.md;
  const isDark = variant === 'dark';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Official Vector Logo Emblem */}
      <div className="relative shrink-0 transition-transform duration-300 hover:scale-105">
        <img 
          src="/logo.svg" 
          alt="Logo AdmiTra PPDB" 
          className={`${currentSize.img} object-contain drop-shadow-md`} 
        />
      </div>

      {showText && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className={`font-black tracking-tight ${
              isDark ? 'text-white' : 'bg-gradient-to-r from-teal-700 via-teal-600 to-blue-600 bg-clip-text text-transparent'
            } ${currentSize.title}`}>
              AdmiTra
            </span>
          </div>
          {showTagline && (
            <span className={`block font-bold uppercase tracking-wider ${
              isDark ? 'text-teal-400' : 'text-slate-400'
            } ${currentSize.tag}`}>
              {tagline}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Logo;
