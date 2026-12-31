import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useEffect } from 'react';
import type { ValidationResult } from '../types/validation';

interface DetailModalProps {
  result: ValidationResult | null;
  onClose: () => void;
}

export function DetailModal({ result, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!result) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [result, onClose]);

  if (!result) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                {result.entityType}
              </span>
              {result.isValid ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Valid Format &amp; Structure
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Invalid
                </span>
              )}
              {result.isDuplicate && (
                <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                  Duplicate of Line {result.duplicateOfLine}
                </span>
              )}
            </div>
            <h3
              id="detail-modal-title"
              className="mt-2 font-mono text-lg font-semibold break-all text-slate-900 sm:text-xl"
            >
              {result.normalizedInput}
            </h3>
            <p className="text-xs text-slate-500">Line {result.lineNumber}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {result.errors.length > 0 && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4">
            <h4 className="text-xs font-semibold tracking-wide text-rose-800 uppercase">
              Validation Errors
            </h4>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-rose-800">
              {result.errors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {result.segments.length > 0 && (
          <div className="mt-5">
            <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Segment Breakdown
            </h4>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {result.segments.map((seg) => (
                <div
                  key={seg.position}
                  className={`rounded-xl border p-3 ${
                    seg.valid
                      ? 'border-slate-200 bg-slate-50/70'
                      : 'border-rose-200 bg-rose-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      {seg.label} ({seg.position})
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        seg.valid ? 'text-slate-900' : 'text-rose-700'
                      }`}
                    >
                      {seg.value}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {seg.description}
                  </p>
                  {'note' in seg && seg.note && (
                    <p className="mt-1 text-[11px] text-slate-500">{seg.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {result.notes.length > 0 && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-600 uppercase">
              <Info className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              Notes &amp; Limitations
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">
              {result.notes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
