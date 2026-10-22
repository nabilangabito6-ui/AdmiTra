import React from 'react';

const Badge = ({ status, size = 'md' }) => {
  const getBadgeStyle = (val) => {
    switch (val?.toLowerCase()) {
      case 'terverifikasi':
      case 'lolos':
      case 'selesai':
      case 'diterima':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20';
      case 'menunggu':
      case 'dalam proses':
      case 'berlangsung':
        return 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/20';
      case 'ditolak':
      case 'tidak lolos':
        return 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20';
      case 'perbaikan':
        return 'bg-orange-50 text-orange-700 border-orange-200 ring-orange-500/20';
      case 'mendatang':
        return 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-500/20';
      case 'zonasi':
        return 'bg-teal-50 text-teal-700 border-teal-200 ring-teal-500/20';
      case 'prestasi':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-indigo-500/20';
      case 'afirmasi':
        return 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/20';
      case 'perpindahan tugas':
        return 'bg-purple-50 text-purple-700 border-purple-200 ring-purple-500/20';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200 ring-slate-500/20';
    }
  };

  const sizeClasses = size === 'sm' 
    ? 'px-2 py-0.5 text-xs' 
    : size === 'lg'
    ? 'px-3.5 py-1 text-sm font-semibold'
    : 'px-2.5 py-1 text-xs font-medium';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ring-1 ring-inset ${getBadgeStyle(status)} ${sizeClasses}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70"></span>
      {status || 'Unknown'}
    </span>
  );
};

export default Badge;

