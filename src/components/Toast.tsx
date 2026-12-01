import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-[#111815] px-4 py-2.5 text-xs font-semibold text-white shadow-lg sm:text-sm"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
      <span className="whitespace-nowrap">{message}</span>
    </div>
  );
};
