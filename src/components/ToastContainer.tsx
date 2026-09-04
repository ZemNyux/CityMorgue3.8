import React from 'react';
import { useApp } from '../context/AppContext';
import { Skull, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => {
        const isWardog = t.type === 'wardog';
        const isSuccess = t.type === 'success';
        const isError = t.type === 'error';

        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl shadow-2xl border backdrop-blur-md transition-all animate-in slide-in-from-right duration-300 ${
              isWardog
                ? 'bg-rose-950/90 border-rose-600 bloody-glow text-white'
                : isSuccess
                ? 'bg-zinc-900/95 border-emerald-500/80 text-white'
                : isError
                ? 'bg-red-950/90 border-red-600 text-white'
                : 'bg-zinc-900/90 border-zinc-700 text-white'
            }`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {isWardog && <Skull className="w-5 h-5 text-rose-400 animate-bounce" />}
              {isSuccess && <CheckCircle className="w-5 h-5 text-emerald-400" />}
              {isError && <AlertTriangle className="w-5 h-5 text-rose-500" />}
              {t.type === 'info' && <Info className="w-5 h-5 text-cyan-400" />}
            </div>

            <div className="flex-1 min-w-0">
              <h5 className="font-heading text-sm tracking-wide">{t.title}</h5>
              <p className="text-xs text-zinc-300 mt-0.5 leading-snug">{t.message}</p>
            </div>

            <button
              type="button"
              onClick={() => removeToast(t.id)}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
