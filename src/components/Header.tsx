import { FileCheck2, ShieldAlert } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
            <FileCheck2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                FileSure-Inspired Utility
              </span>
              <span className="text-slate-300" aria-hidden="true">
                •
              </span>
              <span className="text-xs text-slate-500">
                Independent Technical Assessment Tool
              </span>
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              CIN &amp; LLPIN Checker
            </h1>
            <p className="mt-0.5 text-sm text-slate-600">
              Bulk structural parser and validator for Indian Corporate Identity Numbers
              (CIN) and LLP Identification Numbers (LLPIN).
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 sm:self-center">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <span>
            Format &amp; structural check only — does not verify live MCA registration
          </span>
        </div>
      </div>
    </header>
  );
}
