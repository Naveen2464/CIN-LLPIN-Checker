import { CheckCircle2, Eraser, FileText, Sparkles, Trash2 } from 'lucide-react';

interface InputSectionProps {
  value: string;
  onChange: (value: string) => void;
  onCheck: () => void;
  onClear: () => void;
  onLoadSample: () => void;
  onRemoveDuplicates: () => void;
  duplicateCount: number;
  isChecking: boolean;
}

export function InputSection({
  value,
  onChange,
  onCheck,
  onClear,
  onLoadSample,
  onRemoveDuplicates,
  duplicateCount,
  isChecking,
}: InputSectionProps) {
  const nonEmptyLines = value
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0).length;
  const charCount = value.length;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onCheck();
    }
  };

  return (
    <section
      aria-labelledby="input-heading"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="input-heading" className="text-base font-semibold text-slate-900">
            Enter CINs &amp; LLPINs
          </h2>
          <p className="text-xs text-slate-500">
            Paste one identification number per line. Lowercase inputs and extra spaces
            are normalized automatically.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
            <FileText className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            {nonEmptyLines} {nonEmptyLines === 1 ? 'entry' : 'entries'}
          </span>
          <span>{charCount.toLocaleString()} chars</span>
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="identifier-input" className="sr-only">
          CIN and LLPIN list (one per line)
        </label>
        <textarea
          id="identifier-input"
          name="identifierInput"
          rows={7}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          placeholder={
            'L17110MH1973PLC019786\nU74900DL2015PTC282029\nAAA-1234\nAAB-9087'
          }
          className="w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCheck}
            disabled={!value.trim() || isChecking}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {isChecking ? 'Checking...' : 'Check Identifiers'}
          </button>

          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            <Sparkles className="h-4 w-4 text-blue-600" aria-hidden="true" />
            Load Sample Data
          </button>

          {duplicateCount > 0 && (
            <button
              type="button"
              onClick={onRemoveDuplicates}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-sm font-medium text-amber-900 transition-colors hover:bg-amber-100 focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:outline-none"
            >
              <Eraser className="h-4 w-4 text-amber-700" aria-hidden="true" />
              Remove Duplicates ({duplicateCount})
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-slate-400 sm:inline">
            Tip: Ctrl/Cmd + Enter to check
          </span>
          <button
            type="button"
            onClick={onClear}
            disabled={!value}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>
    </section>
  );
}
