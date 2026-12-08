import React from 'react';

const Badge = ({ status, size = 'md' }) => {
  const getBadgeStyle = (val) => {
    switch (val?.toLowerCase()) {
      case 'terverifikasi':
      case 'lolos':
      case 'selesai':
      case 'diterima':
        return 'bg-emerald-50/90 text-emerald-700 border-emerald-200/80 ring-emerald-500/10';
      case 'menunggu':
      case 'dalam proses':
      case 'berlangsung':
        return 'bg-amber-50/90 text-amber-700 border-amber-200/80 ring-amber-500/10';
      case 'ditolak':
      case 'tidak lolos':
        return 'bg-rose-50/90 text-rose-700 border-rose-200/80 ring-rose-500/10';
      case 'perbaikan':
        return 'bg-amber-50/90 text-amber-700 border-amber-200/80 ring-amber-500/10';
      case 'mendatang':
        return 'bg-indigo-50/90 text-indigo-700 border-indigo-200/80 ring-indigo-500/10';
      case 'zonasi':
        return 'bg-indigo-50/90 text-indigo-700 border-indigo-200/80 ring-indigo-500/10';
      case 'prestasi':
        return 'bg-indigo-50/90 text-indigo-700 border-indigo-200/80 ring-indigo-500/10';
      case 'afirmasi':
        return 'bg-amber-50/90 text-amber-700 border-amber-200/80 ring-amber-500/10';
      case 'perpindahan tugas':
        return 'bg-slate-100/90 text-slate-700 border-slate-200/80 ring-slate-500/10';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200/80 ring-slate-500/10';
    }
  };

  const sizeClasses = size === 'sm' 
    ? 'px-2.5 py-0.5 text-[11px] font-medium' 
    : size === 'lg'
    ? 'px-3.5 py-1 text-sm font-semibold'
    : 'px-2.5 py-1 text-xs font-medium';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ring-1 ring-inset tracking-tight ${getBadgeStyle(status)} ${sizeClasses}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75"></span>
      {status || 'Unknown'}
    </span>
  );
};

export default Badge;

