import type { LlpinSegment, ValidationResult } from '../types/validation';

const LLPIN_REGEX = /^[A-Z]{3}-[0-9]{4}$/;
const LLPIN_NO_HYPHEN_REGEX = /^[A-Z]{3}[0-9]{4}$/;

export function validateLlpin(
  normalizedInput: string,
  rawInput: string,
  lineNumber: number,
): ValidationResult {
  const errors: string[] = [];
  const notes: string[] = [
    'LLPIN is a sequential MCA identifier and does not encode state, incorporation year, listing status, or company type.',
  ];

  if (LLPIN_NO_HYPHEN_REGEX.test(normalizedInput)) {
    errors.push(
      `Missing hyphen in LLPIN '${normalizedInput}'. Expected format is AAA-1234 (3 letters, hyphen, 4 digits).`,
    );
  } else if (!normalizedInput.includes('-')) {
    errors.push(
      `Invalid LLPIN format '${normalizedInput}'. Expected AAA-1234 (3 uppercase letters, hyphen, 4 digits).`,
    );
  } else {
    const parts = normalizedInput.split('-');
    if (parts.length !== 2) {
      errors.push(
        `Invalid LLPIN structure '${normalizedInput}'. Expected exactly one hyphen in AAA-1234 format.`,
      );
    } else {
      const [prefix, suffix] = parts;
      if (!/^[A-Z]{3}$/.test(prefix)) {
        errors.push(
          `Invalid LLPIN prefix '${prefix}'. First 3 characters must be uppercase letters (A–Z).`,
        );
      }
      if (!/^[0-9]{4}$/.test(suffix)) {
        errors.push(
          `Invalid LLPIN registration digits '${suffix}'. Last 4 characters must be numeric digits (0–9).`,
        );
      }
    }
  }

  const isValid = LLPIN_REGEX.test(normalizedInput) && errors.length === 0;
  const [prefixVal = '', suffixVal = ''] = normalizedInput.split('-');

  const segments: LlpinSegment[] = normalizedInput.includes('-')
    ? [
        {
          label: 'Alphabetical Series',
          value: prefixVal,
          position: 'Pos 1–3',
          valid: /^[A-Z]{3}$/.test(prefixVal),
          description: /^[A-Z]{3}$/.test(prefixVal)
            ? '3-letter MCA LLP series prefix'
            : 'Must be 3 uppercase letters',
        },
        {
          label: 'Separator',
          value: '-',
          position: 'Pos 4',
          valid: normalizedInput.split('-').length === 2,
          description: 'Mandatory hyphen separator',
        },
        {
          label: 'Sequential Number',
          value: suffixVal,
          position: 'Pos 5–8',
          valid: /^[0-9]{4}$/.test(suffixVal),
          description: /^[0-9]{4}$/.test(suffixVal)
            ? '4-digit sequential LLP registration number'
            : 'Must be 4 numeric digits',
        },
      ]
    : [];

  return {
    id: `line-${lineNumber}-${normalizedInput}`,
    lineNumber,
    rawInput,
    normalizedInput,
    entityType: 'LLP',
    isValid,
    isDuplicate: false,
    listingStatus: 'Not Applicable',
    errors,
    notes,
    segments,
  };
}
