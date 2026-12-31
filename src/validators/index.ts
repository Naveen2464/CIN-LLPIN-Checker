import type { SummaryStats, ValidationResult } from '../types/validation';
import { validateCin } from './cinValidator';
import { validateLlpin } from './llpinValidator';

export function normalizeIdentifier(raw: string): string {
  return raw.trim().toUpperCase();
}

export type DetectedKind = 'CIN' | 'LLPIN' | 'UNKNOWN';

/**
 * Routes an input string to the appropriate validator so malformed CINs and
 * malformed LLPINs receive specific segment-level diagnostics rather than a
 * generic "unrecognized format" error.
 */
export function detectIdentifierKind(normalized: string): DetectedKind {
  if (!normalized) return 'UNKNOWN';

  // Anything with a hyphen, or 7-char AAA1234 without hyphen, or short 6-9 char alphanumeric
  // that doesn't look like a truncated CIN (L/U + digits) is routed to LLPIN.
  if (normalized.includes('-')) {
    return 'LLPIN';
  }
  if (/^[A-Z]{3}[0-9]{4}$/.test(normalized)) {
    return 'LLPIN';
  }
  if (
    normalized.length >= 6 &&
    normalized.length <= 9 &&
    !/^[LU][0-9]/.test(normalized) &&
    /^[A-Z]{2,4}[0-9]{2,5}$/.test(normalized)
  ) {
    return 'LLPIN';
  }

  // Inputs >= 10 chars or starting with L/U + digits are routed to CIN
  if (normalized.length >= 10 || /^[LU][0-9]/.test(normalized)) {
    return 'CIN';
  }

  return 'UNKNOWN';
}

export function validateSingleIdentifier(
  rawInput: string,
  lineNumber: number,
  currentYear: number = new Date().getFullYear(),
): ValidationResult {
  const normalized = normalizeIdentifier(rawInput);
  const kind = detectIdentifierKind(normalized);

  if (kind === 'CIN') {
    return validateCin(normalized, rawInput, lineNumber, currentYear);
  }
  if (kind === 'LLPIN') {
    return validateLlpin(normalized, rawInput, lineNumber);
  }

  return {
    id: `line-${lineNumber}-${normalized}`,
    lineNumber,
    rawInput,
    normalizedInput: normalized,
    entityType: 'Unknown',
    isValid: false,
    isDuplicate: false,
    listingStatus: 'Not Applicable',
    errors: [
      `Unrecognized format '${normalized}'. Expected a 21-character CIN (e.g., L17110MH1973PLC019786) or an LLPIN (e.g., AAA-1234).`,
    ],
    notes: [],
    segments: [],
  };
}

export interface BatchValidationOutput {
  results: ValidationResult[];
  summary: SummaryStats;
}

export function validateBatch(
  rawText: string,
  currentYear: number = new Date().getFullYear(),
): BatchValidationOutput {
  const lines = rawText.split(/\r?\n/);
  const seen = new Map<string, number>();
  const results: ValidationResult[] = [];

  lines.forEach((rawLine, index) => {
    const normalized = normalizeIdentifier(rawLine);
    if (!normalized) return;

    const lineNumber = index + 1;
    const result = validateSingleIdentifier(rawLine, lineNumber, currentYear);

    const firstSeenLine = seen.get(normalized);
    if (firstSeenLine !== undefined) {
      result.isDuplicate = true;
      result.duplicateOfLine = firstSeenLine;
    } else {
      seen.set(normalized, lineNumber);
    }

    results.push(result);
  });

  const summary: SummaryStats = {
    total: results.length,
    valid: results.filter((r) => r.isValid).length,
    invalid: results.filter((r) => !r.isValid).length,
    companies: results.filter((r) => r.entityType === 'Company').length,
    llps: results.filter((r) => r.entityType === 'LLP').length,
    duplicates: results.filter((r) => r.isDuplicate).length,
  };

  return { results, summary };
}

export function deduplicateInputText(rawText: string): {
  deduplicatedText: string;
  removedCount: number;
} {
  const lines = rawText.split(/\r?\n/);
  const seen = new Set<string>();
  const kept: string[] = [];
  let removedCount = 0;

  for (const line of lines) {
    const normalized = normalizeIdentifier(line);
    if (!normalized) continue;
    if (seen.has(normalized)) {
      removedCount += 1;
      continue;
    }
    seen.add(normalized);
    kept.push(line.trim());
  }

  return {
    deduplicatedText: kept.join('\n'),
    removedCount,
  };
}
