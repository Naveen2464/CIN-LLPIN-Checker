import { Check, CheckCircle2, ChevronRight, Copy, XCircle } from 'lucide-react';
import { useState } from 'react';
import type { ValidationResult } from '../types/validation';

interface ResultsTableProps {
  results: ValidationResult[];
  onSelectResult: (result: ValidationResult) => void;
  onCopySingle: (result: ValidationResult) => Promise<void>;
}

export function ResultsTable({
  results,
  onSelectResult,
  onCopySingle,
}: ResultsTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (
    e: React.MouseEvent,
    result: ValidationResult,
  ) => {
    e.stopPropagation();
    await onCopySingle(result);
    setCopiedId(result.id);
    setTimeout(() => setCopiedId((prev) => (prev === result.id ? null : prev)), 1500);
  };

  if (results.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-sm font-medium text-slate-700">
          No matching validation results
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Try clearing your search query or switching the active filter.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase">
            <tr>
              <th scope="col" className="px-4 py-3">Identification Number</th>
              <th scope="col" className="px-4 py-3">Entity Type</th>
              <th scope="col" className="px-4 py-3">Status</th>
              <th scope="col" className="px-4 py-3">Listing</th>
              <th scope="col" className="px-4 py-3">State</th>
              <th scope="col" className="px-4 py-3">Year</th>
              <th scope="col" className="px-4 py-3">Company Type</th>
              <th scope="col" className="px-4 py-3">Error Details</th>
              <th scope="col" className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {results.map((r) => {
              const isLlp = r.entityType === 'LLP';
              const isCopied = copiedId === r.id;

              return (
                <tr
                  key={r.id}
                  onClick={() => onSelectResult(r)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectResult(r);
                    }
                  }}
                  className="cursor-pointer transition-colors hover:bg-blue-50/40 focus:bg-blue-50/50 focus:outline-none"
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-900">
                        {r.normalizedInput}
                      </span>
                      {r.isDuplicate && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-800">
                          Dup #{r.duplicateOfLine}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400">Line {r.lineNumber}</span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${
                        r.entityType === 'Company'
                          ? 'bg-blue-50 text-blue-700'
                          : r.entityType === 'LLP'
                            ? 'bg-indigo-50 text-indigo-700'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {r.entityType}
                    </span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    {r.isValid ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Valid
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Invalid
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">
                    {isLlp || r.listingStatus === 'Not Applicable' ? (
                      <span className="text-slate-400">—</span>
                    ) : (
                      r.listingStatus
                    )}
                  </td>

                  <td className="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">
                    {isLlp ? (
                      <span className="text-slate-400">—</span>
                    ) : r.stateName ? (
                      <span>
                        {r.stateName}{' '}
                        <span className="text-slate-400">({r.stateCode})</span>
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-xs text-slate-700 tabular-nums whitespace-nowrap">
                    {isLlp || !r.incorporationYear ? (
                      <span className="text-slate-400">—</span>
                    ) : (
                      r.incorporationYear
                    )}
                  </td>

                  <td className="px-4 py-3 text-xs text-slate-700">
                    {isLlp || !r.companyTypeName ? (
                      <span className="text-slate-400">—</span>
                    ) : (
                      <div>
                        <span>{r.companyTypeName}</span>
                        {r.companyTypeVerification === 'extended' && (
                          <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                            Extended
                          </span>
                        )}
                      </div>
                    )}
                  </td>

                  <td className="max-w-xs px-4 py-3 text-xs">
                    {r.errors.length > 0 ? (
                      <p className="line-clamp-2 text-rose-700">{r.errors[0]}</p>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>

                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, r)}
                        aria-label={`Copy result for ${r.normalizedInput}`}
                        className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                      <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="divide-y divide-slate-200 md:hidden">
        {results.map((r) => {
          const isLlp = r.entityType === 'LLP';
          const isCopied = copiedId === r.id;

          return (
            <div
              key={r.id}
              onClick={() => onSelectResult(r)}
              className="cursor-pointer p-4 transition-colors active:bg-slate-50"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-sm font-semibold text-slate-900">
                      {r.normalizedInput}
                    </span>
                    {r.isDuplicate && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-800">
                        Dup #{r.duplicateOfLine}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                    <span>Line {r.lineNumber}</span>
                    <span>•</span>
                    <span>{r.entityType}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {r.isValid ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Valid
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700">
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Invalid
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, r)}
                    aria-label={`Copy result for ${r.normalizedInput}`}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    {isCopied ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {!isLlp && r.entityType === 'Company' && (
                <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <dt className="text-slate-400">Listing</dt>
                    <dd className="font-medium text-slate-700">
                      {r.listingStatus === 'Not Applicable' ? '—' : r.listingStatus}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Year</dt>
                    <dd className="font-medium text-slate-700">
                      {r.incorporationYear ?? '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">State</dt>
                    <dd className="font-medium text-slate-700">
                      {r.stateName ? `${r.stateName} (${r.stateCode})` : '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Type</dt>
                    <dd className="font-medium text-slate-700">
                      {r.companyTypeName ?? '—'}
                    </dd>
                  </div>
                </dl>
              )}

              {r.errors.length > 0 && (
                <p className="mt-2.5 rounded-md bg-rose-50 px-2.5 py-1.5 text-xs text-rose-700">
                  {r.errors[0]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
