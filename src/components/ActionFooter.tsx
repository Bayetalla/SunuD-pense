import React, { useState } from 'react';
import { Check, Copy, Eye, RotateCcw } from 'lucide-react';
import type { AppState } from '../types/expense';
import { buildWhatsAppReport, copyToClipboard } from '../utils/whatsappExport';

interface ActionFooterProps {
  state: AppState;
  onRequestNewMonth: () => void;
}

export const ActionFooter: React.FC<ActionFooterProps> = ({
  state,
  onRequestNewMonth,
}) => {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const reportText = buildWhatsAppReport(state);

  const handleCopy = async () => {
    const ok = await copyToClipboard(reportText);
    if (ok) {
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2600);
    } else {
      setCopyError(true);
      setShowPreview(true);
    }
  };

  return (
    <section
      aria-label="Actions du mois"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleCopy}
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0D6E5B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0A5748] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Bilan copié pour WhatsApp</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Copier le bilan</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowPreview((prev) => !prev)}
          aria-expanded={showPreview}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E5B]"
        >
          <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{showPreview ? 'Masquer aperçu' : 'Aperçu'}</span>
        </button>

        <button
          type="button"
          onClick={onRequestNewMonth}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-red-600 transition-colors hover:border-red-200 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Nouveau mois</span>
        </button>
      </div>

      {copyError && (
        <p role="alert" className="mt-3 text-xs font-medium text-amber-700">
          La copie automatique a été bloquée. Sélectionnez le texte ci-dessous pour le copier sur WhatsApp.
        </p>
      )}

      {showPreview && (
        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs leading-relaxed text-slate-700">
          {reportText}
        </pre>
      )}
    </section>
  );
};
