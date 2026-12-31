import { lookupCompanyType } from '../constants/companyTypes';
import { lookupStateCode } from '../constants/stateCodes';
import type { CinSegment, ListingStatus, ValidationResult } from '../types/validation';

const CIN_LENGTH = 21;

export function validateCin(
  normalizedInput: string,
  rawInput: string,
  lineNumber: number,
  currentYear: number = new Date().getFullYear(),
): ValidationResult {
  const errors: string[] = [];
  const notes: string[] = [];

  if (/[^A-Z0-9]/.test(normalizedInput)) {
    errors.push(
      'CIN must contain only uppercase letters and digits (no spaces or special characters).',
    );
  }

  if (normalizedInput.length !== CIN_LENGTH) {
    errors.push(
      `Incorrect CIN length (got ${normalizedInput.length}, expected ${CIN_LENGTH} characters).`,
    );

    return {
      id: `line-${lineNumber}-${normalizedInput}`,
      lineNumber,
      rawInput,
      normalizedInput,
      entityType: 'Company',
      isValid: false,
      isDuplicate: false,
      listingStatus: 'Not Applicable',
      errors,
      notes,
      segments: [],
    };
  }

  const listingChar = normalizedInput.slice(0, 1);
  const industryCode = normalizedInput.slice(1, 6);
  const stateCode = normalizedInput.slice(6, 8);
  const yearStr = normalizedInput.slice(8, 12);
  const companyTypeCode = normalizedInput.slice(12, 15);
  const registrationNumber = normalizedInput.slice(15, 21);

  // 1. Listing status (pos 1)
  let listingStatus: ListingStatus = 'Not Applicable';
  let listingValid = true;
  if (listingChar === 'L') {
    listingStatus = 'Listed';
  } else if (listingChar === 'U') {
    listingStatus = 'Unlisted';
  } else {
    listingValid = false;
    errors.push(
      `Invalid listing indicator '${listingChar}' at position 1. Expected 'L' (Listed) or 'U' (Unlisted).`,
    );
  }

  // 2. Industry / NIC code format (pos 2-6)
  const industryValid = /^\d{5}$/.test(industryCode);
  if (!industryValid) {
    errors.push(
      `Invalid industry code '${industryCode}' at positions 2–6. Expected 5 numeric digits.`,
    );
  } else {
    notes.push(
      '5-digit industry code matches NIC numeric format (not verified against the official NIC activity table).',
    );
  }

  // 3. State / UT code (pos 7-8)
  const stateInfo = lookupStateCode(stateCode);
  const stateValid = Boolean(stateInfo);
  if (!stateInfo) {
    if (stateCode === 'DH') {
      errors.push(
        "Unsupported state code 'DH' at positions 7–8. Use 'DN' for Dadra and Nagar Haveli or 'DD' for Daman and Diu.",
      );
    } else {
      errors.push(`Unsupported state code '${stateCode}' at positions 7–8.`);
    }
  }

  // 4. Year of incorporation (pos 9-12)
  const isFourDigits = /^\d{4}$/.test(yearStr);
  const parsedYear = isFourDigits ? Number(yearStr) : NaN;
  let yearValid = false;
  if (!isFourDigits) {
    errors.push(
      `Invalid incorporation year '${yearStr}' at positions 9–12. Expected a 4-digit year.`,
    );
  } else if (parsedYear === 0) {
    errors.push("Invalid incorporation year '0000' at positions 9–12.");
  } else if (parsedYear > currentYear) {
    errors.push(
      `Invalid incorporation year '${yearStr}' at positions 9–12 (cannot exceed ${currentYear}).`,
    );
  } else {
    yearValid = true;
  }

  // 5. Company classification (pos 13-15)
  const companyTypeInfo = lookupCompanyType(companyTypeCode);
  const companyTypeValid = Boolean(companyTypeInfo);
  if (!companyTypeInfo) {
    errors.push(
      `Unrecognized company classification '${companyTypeCode}' at positions 13–15.`,
    );
  } else if (companyTypeInfo.verificationStatus === 'extended') {
    notes.push(
      `Classification '${companyTypeCode}' (${companyTypeInfo.name}) is an extended practitioner code tracked separately from core documented MCA codes.`,
    );
  }

  // 6. ROC registration number (pos 16-21)
  const regValid = /^\d{6}$/.test(registrationNumber);
  if (!regValid) {
    errors.push(
      `Invalid ROC registration number '${registrationNumber}' at positions 16–21. Expected 6 numeric digits.`,
    );
  }

  const segments: CinSegment[] = [
    {
      label: 'Listing Status',
      value: listingChar,
      position: 'Pos 1',
      valid: listingValid,
      description:
        listingChar === 'L'
          ? 'Listed on a recognized stock exchange'
          : listingChar === 'U'
            ? 'Unlisted company'
            : 'Expected L or U',
    },
    {
      label: 'Industry / NIC Code',
      value: industryCode,
      position: 'Pos 2–6',
      valid: industryValid,
      description: industryValid
        ? '5-digit numeric NIC format'
        : 'Must be 5 numeric digits',
      note: industryValid
        ? 'Numeric format only; not checked against NIC activity table'
        : undefined,
    },
    {
      label: 'State / UT Code',
      value: stateCode,
      position: 'Pos 7–8',
      valid: stateValid,
      description: stateInfo ? stateInfo.name : 'Unrecognized MCA state/UT code',
      note: stateInfo?.source,
    },
    {
      label: 'Incorporation Year',
      value: yearStr,
      position: 'Pos 9–12',
      valid: yearValid,
      description: yearValid ? `Incorporated in ${yearStr}` : 'Invalid 4-digit year',
    },
    {
      label: 'Company Classification',
      value: companyTypeCode,
      position: 'Pos 13–15',
      valid: companyTypeValid,
      description: companyTypeInfo
        ? companyTypeInfo.name
        : 'Unrecognized classification code',
      note: companyTypeInfo?.source,
    },
    {
      label: 'ROC Registration No.',
      value: registrationNumber,
      position: 'Pos 16–21',
      valid: regValid,
      description: regValid
        ? '6-digit sequential ROC registration number'
        : 'Must be 6 numeric digits',
    },
  ];

  return {
    id: `line-${lineNumber}-${normalizedInput}`,
    lineNumber,
    rawInput,
    normalizedInput,
    entityType: 'Company',
    isValid: errors.length === 0,
    isDuplicate: false,
    listingStatus,
    stateCode: stateInfo?.code ?? stateCode,
    stateName: stateInfo?.name,
    incorporationYear: yearValid ? parsedYear : undefined,
    industryCode,
    companyTypeCode,
    companyTypeName: companyTypeInfo?.name,
    companyTypeVerification: companyTypeInfo?.verificationStatus,
    registrationNumber,
    errors,
    notes,
    segments,
  };
}
