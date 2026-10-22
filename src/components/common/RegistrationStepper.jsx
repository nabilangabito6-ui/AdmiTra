import React from 'react';
import { NavLink } from 'react-router-dom';
import { User, Users, GraduationCap, FileUp, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const steps = [
  { id: 1, name: 'Biodata Peserta', path: '/peserta/biodata', icon: User, desc: 'Identitas diri' },
  { id: 2, name: 'Orang Tua / Wali', path: '/peserta/orang-tua', icon: Users, desc: 'Data keluarga' },
  { id: 3, name: 'Data Sekolah', path: '/peserta/sekolah', icon: GraduationCap, desc: 'Asal sekolah & nilai' },
  { id: 4, name: 'Upload Berkas', path: '/peserta/berkas', icon: FileUp, desc: 'Dokumen pendukung' },
];

const RegistrationStepper = ({ currentStep = 1 }) => {
  const { activePeserta } = useApp();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 lg:p-6 shadow-sm mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 bg-teal-50 px-2.5 py-1 rounded-md">
            Alur Pendaftaran PPDB
          </span>
          <h2 className="text-lg lg:text-xl font-bold text-slate-800 mt-1">Formulir Pendaftaran Siswa Baru</h2>
          <p className="text-xs lg:text-sm text-slate-500">
            Lengkapi ke-4 tahapan formulir di bawah ini dengan data yang valid dan benar.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200/60">
          <div className="text-right">
            <p className="text-xs text-slate-400 font-medium">Nomor Pendaftaran</p>
            <p className="text-sm font-bold text-slate-800 font-mono">{activePeserta?.id || 'P001'}</p>
          </div>
          <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Jalur Pilihan</p>
            <p className="text-sm font-bold text-teal-700">{activePeserta?.jalur || 'Zonasi'}</p>
          </div>
        </div>
      </div>

      {/* Steps List */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4">
        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isDone = currentStep > step.id;

          return (
            <NavLink
              key={step.id}
              to={step.path}
              className={`relative flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                isActive
                  ? 'bg-teal-50/70 border-teal-500 ring-2 ring-teal-500/20'
                  : isDone
                  ? 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100/70 text-slate-600'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                    : isDone
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-500'
                }`}
              >
                {isDone ? <Check className="w-5 h-5 stroke-[2.5]" /> : <Icon className="w-5 h-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className={`text-[11px] font-semibold tracking-wider uppercase ${
                  isActive ? 'text-teal-700' : isDone ? 'text-emerald-700' : 'text-slate-400'
                }`}>
                  Langkah {step.id}
                </p>
                <p className={`text-xs md:text-sm font-bold truncate ${
                  isActive ? 'text-teal-900' : 'text-slate-700'
                }`}>
                  {step.name}
                </p>
                <p className="text-[11px] text-slate-400 truncate hidden lg:block">
                  {step.desc}
                </p>
              </div>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default RegistrationStepper;

