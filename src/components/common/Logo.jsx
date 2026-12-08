import React from 'react';

export default function Logo({ className = "" }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Ikon Geometris Modern: Huruf 'A' + Gerbang/Buku Terbuka */}
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20">
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3L4 20" />
          <path d="M12 3L20 20" />
          <path d="M7.5 14h9" />
          <circle cx="12" cy="18" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </div>

      {/* Teks Brand */}
      <div className="flex flex-col">
        <span className="text-xl font-extrabold tracking-tight text-slate-900 leading-none">
          Admi<span className="text-indigo-600">Tra</span>
        </span>
        <span className="mt-1 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
          PPDB Swasta, Madrasah & Yayasan
        </span>
      </div>
    </div>
  );
}