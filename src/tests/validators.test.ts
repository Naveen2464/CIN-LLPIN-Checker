import { describe, expect, it } from 'vitest';
import { buildCsvContent } from '../utils/csvExport';
import {
  deduplicateInputText,
  validateBatch,
  validateSingleIdentifier,
} from '../validators';

describe('CIN Validator', () => {
  it('validates a listed public limited CIN (L17110MH1973PLC019786)', () => {
    const res = validateSingleIdentifier('L17110MH1973PLC019786', 1, 2026);
    expect(res.isValid).toBe(true);
    expect(res.entityType).toBe('Company');
    expect(res.listingStatus).toBe('Listed');
    expect(res.stateCode).toBe('MH');
    expect(res.stateName).toBe('Maharashtra');
    expect(res.incorporationYear).toBe(1973);
    expect(res.companyTypeCode).toBe('PLC');
    expect(res.companyTypeName).toBe('Public Limited Company');
    expect(res.companyTypeVerification).toBe('documented');
    expect(res.errors).toEqual([]);
  });

  it('validates MCA-documented state codes CG, OD, UK, TS, DN, and DD', () => {
    const cases = [
      { cin: 'U40100CG2005SGC017890', state: 'Chhattisgarh' },
      { cin: 'U27100OD2010PTC012345', state: 'Odisha' },
      { cin: 'U74999UK2016PTC001234', state: 'Uttarakhand' },
      { cin: 'U85110TS2018NPL123456', state: 'Telangana' },
      { cin: 'U24230DN2008PTC000456', state: 'Dadra and Nagar Haveli' },
      { cin: 'U25200DD2009PTC000789', state: 'Daman and Diu' },
    ];
    for (const c of cases) {
      const res = validateSingleIdentifier(c.cin, 1, 2026);
      expect(res.isValid).toBe(true);
      expect(res.stateName).toBe(c.state);
    }
  });

  it('rejects DH as an invalid state code and suggests DN or DD', () => {
    const res = validateSingleIdentifier('U74900DH2019PTC123456', 1, 2026);
    expect(res.isValid).toBe(false);
    expect(res.errors[0]).toContain("Unsupported state code 'DH'");
    expect(res.errors[0]).toContain('DN');
    expect(res.errors[0]).toContain('DD');
  });

  it('flags extended classification code OPC with a transparency note', () => {
    const res = validateSingleIdentifier('U72900KA2021OPC145678', 1, 2026);
    expect(res.isValid).toBe(true);
    expect(res.companyTypeCode).toBe('OPC');
    expect(res.companyTypeVerification).toBe('extended');
    expect(res.notes.some((n) => n.includes('extended practitioner code'))).toBe(true);
  });

  it('reports specific errors for malformed CINs', () => {
    const badLength = validateSingleIdentifier('L17110MH1973PLC0197', 1, 2026);
    expect(badLength.isValid).toBe(false);
    expect(badLength.entityType).toBe('Company');
    expect(badLength.errors[0]).toContain('Incorrect CIN length');

    const badListing = validateSingleIdentifier('X17110MH1973PLC019786', 1, 2026);
    expect(badListing.isValid).toBe(false);
    expect(badListing.errors[0]).toContain("Invalid listing indicator 'X'");

    const badIndustry = validateSingleIdentifier('L1711AMH1973PLC019786', 1, 2026);
    expect(badIndustry.isValid).toBe(false);
    expect(badIndustry.errors[0]).toContain("Invalid industry code '1711A'");

    const futureYear = validateSingleIdentifier('U74900MH2099PTC282029', 1, 2026);
    expect(futureYear.isValid).toBe(false);
    expect(futureYear.errors[0]).toContain("Invalid incorporation year '2099'");

    const zeroYear = validateSingleIdentifier('U74900MH0000PTC282029', 1, 2026);
    expect(zeroYear.isValid).toBe(false);
    expect(zeroYear.errors[0]).toContain("Invalid incorporation year '0000'");

    const badClass = validateSingleIdentifier('L17110MH1973XYZ019786', 1, 2026);
    expect(badClass.isValid).toBe(false);
    expect(badClass.errors[0]).toContain("Unrecognized company classification 'XYZ'");

    const badReg = validateSingleIdentifier('L17110MH1973PLC01978A', 1, 2026);
    expect(badReg.isValid).toBe(false);
    expect(badReg.errors[0]).toContain("Invalid ROC registration number '01978A'");
  });
});

describe('LLPIN Validator', () => {
  it('validates a standard LLPIN and normalizes lowercase + spaces', () => {
    const res = validateSingleIdentifier('  aaa-1234  ', 1, 2026);
    expect(res.isValid).toBe(true);
    expect(res.normalizedInput).toBe('AAA-1234');
    expect(res.entityType).toBe('LLP');
    expect(res.listingStatus).toBe('Not Applicable');
    expect(res.stateCode).toBeUndefined();
    expect(res.incorporationYear).toBeUndefined();
    expect(res.companyTypeCode).toBeUndefined();
  });

  it('reports specific errors for missing hyphen or invalid segments', () => {
    const missingHyphen = validateSingleIdentifier('AAA1234', 1, 2026);
    expect(missingHyphen.isValid).toBe(false);
    expect(missingHyphen.entityType).toBe('LLP');
    expect(missingHyphen.errors[0]).toContain('Missing hyphen');

    const badPrefix = validateSingleIdentifier('12A-1234', 1, 2026);
    expect(badPrefix.isValid).toBe(false);
    expect(badPrefix.errors[0]).toContain("Invalid LLPIN prefix '12A'");

    const badDigits = validateSingleIdentifier('AAA-123', 1, 2026);
    expect(badDigits.isValid).toBe(false);
    expect(badDigits.errors[0]).toContain("Invalid LLPIN registration digits '123'");
  });
});

describe('Batch Validation, Duplicates & CSV Export', () => {
  it('handles empty input and whitespace-only lines', () => {
    const empty = validateBatch('   \n\n  ');
    expect(empty.results).toHaveLength(0);
    expect(empty.summary.total).toBe(0);
  });

  it('processes mixed inputs and flags duplicates accurately', () => {
    const input = [
      'L17110MH1973PLC019786',
      '',
      '  aaa-1234 ',
      'l17110mh1973plc019786',
      'HELLO',
    ].join('\n');

    const { results, summary } = validateBatch(input, 2026);
    expect(summary.total).toBe(4);
    expect(summary.valid).toBe(3);
    expect(summary.invalid).toBe(1);
    expect(summary.companies).toBe(2);
    expect(summary.llps).toBe(1);
    expect(summary.duplicates).toBe(1);
    expect(results[2].isDuplicate).toBe(true);
    expect(results[2].duplicateOfLine).toBe(1);
    expect(results[3].entityType).toBe('Unknown');
  });

  it('deduplicates input text case-insensitively', () => {
    const { deduplicatedText, removedCount } = deduplicateInputText(
      'AAA-1234\naaa-1234\nL17110MH1973PLC019786\n',
    );
    expect(removedCount).toBe(1);
    expect(deduplicatedText).toBe('AAA-1234\nL17110MH1973PLC019786');
  });

  it('exports valid CSV with proper headers and Not Applicable LLP fields', () => {
    const { results } = validateBatch('L17110MH1973PLC019786\nAAA-1234', 2026);
    const csv = buildCsvContent(results);
    const lines = csv.split('\r\n');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toContain('"Identification Number"');
    expect(lines[1]).toContain('"L17110MH1973PLC019786"');
    expect(lines[2]).toContain('"AAA-1234"');
    expect(lines[2]).toContain('"Not Applicable"');
  });
});
