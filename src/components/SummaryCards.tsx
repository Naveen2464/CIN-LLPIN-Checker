import { Building2, CheckCircle2, FileSpreadsheet, Landmark, XCircle } from 'lucide-react';
import type { SummaryStats } from '../types/validation';

interface SummaryCardsProps {
  summary: SummaryStats;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      label: 'Total Entries',
      value: summary.total,
      icon: FileSpreadsheet,
      accent: 'text-slate-700 bg-slate-100',
      valueClass: 'text-slate-900',
    },
    {
      label: 'Valid (Format)',
      value: summary.valid,
      icon: CheckCircle2,
      accent: 'text-emerald-700 bg-emerald-50',
      valueClass: 'text-emerald-700',
    },
    {
      label: 'Invalid',
      value: summary.invalid,
      icon: XCircle,
      accent: 'text-rose-700 bg-rose-50',
      valueClass: 'text-rose-700',
    },
    {
      label: 'Companies (CIN)',
      value: summary.companies,
      icon: Building2,
      accent: 'text-blue-700 bg-blue-50',
      valueClass: 'text-slate-900',
    },
    {
      label: 'LLPs (LLPIN)',
      value: summary.llps,
      icon: Landmark,
      accent: 'text-indigo-700 bg-indigo-50',
      valueClass: 'text-slate-900',
    },
  ];

  return (
    <section aria-label="Validation Summary" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div>
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <p className={`mt-1 text-2xl font-semibold tabular-nums ${card.valueClass}`}>
                {card.value}
              </p>
            </div>
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.accent}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
        );
      })}
    </section>
  );
}
