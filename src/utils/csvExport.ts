import type { ValidationResult } from '../types/validation';

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export function buildCsvContent(results: ValidationResult[]): string {
  const headers = [
    'Line',
    'Identification Number',
    'Entity Type',
    'Validation Status',
    'Duplicate',
    'Listing Status',
    'State Code',
    'State / UT',
    'Incorporation Year',
    'Company Type Code',
    'Company Type',
    'Industry / NIC Code',
    'Registration Number',
    'Error Details',
    'Notes',
  ];

  const rows = results.map((r) => {
    const isLlp = r.entityType === 'LLP';
    return [
      String(r.lineNumber),
      r.normalizedInput,
      r.entityType,
      r.isValid ? 'Valid (Format & Structure)' : 'Invalid',
      r.isDuplicate && r.duplicateOfLine ? `Yes (Line ${r.duplicateOfLine})` : 'No',
      isLlp ? 'Not Applicable' : r.listingStatus,
      isLlp ? 'Not Applicable' : (r.stateCode ?? ''),
      isLlp ? 'Not Applicable' : (r.stateName ?? ''),
      isLlp ? 'Not Applicable' : (r.incorporationYear ? String(r.incorporationYear) : ''),
      isLlp ? 'Not Applicable' : (r.companyTypeCode ?? ''),
      isLlp ? 'Not Applicable' : (r.companyTypeName ?? ''),
      isLlp ? 'Not Applicable' : (r.industryCode ?? ''),
      isLlp ? 'Not Applicable' : (r.registrationNumber ?? ''),
      r.errors.join(' | '),
      r.notes.join(' | '),
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
}

export function downloadResultsCsv(
  results: ValidationResult[],
  filename: string = 'cin-llpin-validation-results.csv',
): void {
  const csv = buildCsvContent(results);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatResultForClipboard(r: ValidationResult): string {
  const status = r.isValid ? 'VALID' : 'INVALID';
  if (r.entityType === 'LLP') {
    const detail = r.isValid ? 'LLP (Sequential MCA ID)' : r.errors.join('; ');
    return `${r.normalizedInput} | ${r.entityType} | ${status} | ${detail}`;
  }
  if (r.entityType === 'Company') {
    const meta = [
      r.listingStatus,
      r.stateName ? `${r.stateName} (${r.stateCode})` : r.stateCode,
      r.incorporationYear ? String(r.incorporationYear) : undefined,
      r.companyTypeName ? `${r.companyTypeName} (${r.companyTypeCode})` : r.companyTypeCode,
    ]
      .filter(Boolean)
      .join(', ');
    const detail = r.isValid ? meta : r.errors.join('; ');
    return `${r.normalizedInput} | ${r.entityType} | ${status} | ${detail}`;
  }
  return `${r.normalizedInput} | Unknown | ${status} | ${r.errors.join('; ')}`;
}
