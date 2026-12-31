import { useMemo, useState } from 'react';
import { DetailModal } from './components/DetailModal';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { ResultsTable } from './components/ResultsTable';
import { ResultsToolbar } from './components/ResultsToolbar';
import { SummaryCards } from './components/SummaryCards';
import { SAMPLE_IDENTIFIERS } from './constants/sampleData';
import type { FilterStatus, ValidationResult } from './types/validation';
import { downloadResultsCsv, formatResultForClipboard } from './utils/csvExport';
import {
  deduplicateInputText,
  validateBatch,
  type BatchValidationOutput,
} from './validators';

export function App() {
  const [inputText, setInputText] = useState<string>('');
  const [batchOutput, setBatchOutput] = useState<BatchValidationOutput | null>(null);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedResult, setSelectedResult] = useState<ValidationResult | null>(null);

  const handleCheck = () => {
    if (!inputText.trim()) {
      setBatchOutput(null);
      return;
    }
    const output = validateBatch(inputText);
    setBatchOutput(output);
    setFilter('all');
  };

  const handleLoadSample = () => {
    setInputText(SAMPLE_IDENTIFIERS);
    const output = validateBatch(SAMPLE_IDENTIFIERS);
    setBatchOutput(output);
    setFilter('all');
    setSearchQuery('');
  };

  const handleClear = () => {
    setInputText('');
    setBatchOutput(null);
    setSearchQuery('');
    setFilter('all');
    setSelectedResult(null);
  };

  const handleRemoveDuplicates = () => {
    const { deduplicatedText } = deduplicateInputText(inputText);
    setInputText(deduplicatedText);
    if (deduplicatedText.trim()) {
      setBatchOutput(validateBatch(deduplicatedText));
    } else {
      setBatchOutput(null);
    }
  };

  const filteredResults = useMemo(() => {
    if (!batchOutput) return [];
    const q = searchQuery.trim().toLowerCase();

    return batchOutput.results.filter((r) => {
      if (filter === 'valid' && !r.isValid) return false;
      if (filter === 'invalid' && r.isValid) return false;
      if (filter === 'company' && r.entityType !== 'Company') return false;
      if (filter === 'llp' && r.entityType !== 'LLP') return false;

      if (!q) return true;
      const haystack = [
        r.normalizedInput,
        r.entityType,
        r.stateName,
        r.stateCode,
        r.companyTypeName,
        r.companyTypeCode,
        r.incorporationYear ? String(r.incorporationYear) : '',
        r.listingStatus,
        ...r.errors,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [batchOutput, filter, searchQuery]);

  const handleCopySingle = async (result: ValidationResult) => {
    await navigator.clipboard.writeText(formatResultForClipboard(result));
  };

  const handleCopyAll = async () => {
    const text = filteredResults.map(formatResultForClipboard).join('\n');
    await navigator.clipboard.writeText(text);
  };

  const handleExportCsv = () => {
    downloadResultsCsv(filteredResults);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <InputSection
          value={inputText}
          onChange={setInputText}
          onCheck={handleCheck}
          onClear={handleClear}
          onLoadSample={handleLoadSample}
          onRemoveDuplicates={handleRemoveDuplicates}
          duplicateCount={batchOutput?.summary.duplicates ?? 0}
          isChecking={false}
        />

        {batchOutput ? (
          <div className="space-y-4">
            <SummaryCards summary={batchOutput.summary} />

            <ResultsToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filter={filter}
              onFilterChange={setFilter}
              summary={batchOutput.summary}
              filteredCount={filteredResults.length}
              onCopyAll={handleCopyAll}
              onExportCsv={handleExportCsv}
            />

            <ResultsTable
              results={filteredResults}
              onSelectResult={setSelectedResult}
              onCopySingle={handleCopySingle}
            />
          </div>
        ) : (
          <section className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <h2 className="text-sm font-semibold text-slate-800">
              Ready to validate CINs and LLPINs
            </h2>
            <p className="mx-auto mt-1 max-w-xl text-xs text-slate-500">
              Paste one or more 21-character CINs (e.g.{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-slate-700">
                L17110MH1973PLC019786
              </code>
              ) or LLPINs (e.g.{' '}
              <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-slate-700">
                AAA-1234
              </code>
              ) above, or click <strong>Load Sample Data</strong> to test mixed entries.
            </p>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          Format &amp; structural validation runs locally in your browser. Not
          affiliated with the Ministry of Corporate Affairs (MCA) or FileSure.
        </div>
      </footer>

      <DetailModal
        result={selectedResult}
        onClose={() => setSelectedResult(null)}
      />
    </div>
  );
}

export default App;
