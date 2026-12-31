export interface CompanyTypeInfo {
  code: string;
  name: string;
  description: string;
  verificationStatus: 'documented' | 'extended';
  source: string;
}

/**
 * Standard MCA CIN 3-letter classification codes documented in MCA guides
 * and ROC reference tables.
 */
export const DOCUMENTED_COMPANY_TYPES: Record<string, CompanyTypeInfo> = {
  PTC: {
    code: 'PTC',
    name: 'Private Limited Company',
    description: 'Privately held company restricted from offering shares to the public.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / taxguru.in',
  },
  PLC: {
    code: 'PLC',
    name: 'Public Limited Company',
    description: 'Public company permitted to offer shares to the general public.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / taxguru.in',
  },
  GOI: {
    code: 'GOI',
    name: 'Government of India Company',
    description: 'Company owned or majority-controlled by the Central Government of India.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / legaljini.com',
  },
  SGC: {
    code: 'SGC',
    name: 'State Government Company',
    description: 'Company owned or majority-controlled by a State Government in India.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / capreetiaggarwal.com',
  },
  NPL: {
    code: 'NPL',
    name: 'Not-for-Profit License Company (Section 8)',
    description: 'Licensed charitable or non-profit company formed under Section 8 (formerly Section 25).',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / legaljini.com',
  },
  GAP: {
    code: 'GAP',
    name: 'General Association – Public',
    description: 'Public company limited by guarantee rather than share capital.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / legaljini.com',
  },
  GAT: {
    code: 'GAT',
    name: 'General Association – Private',
    description: 'Private company limited by guarantee rather than share capital.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / legaljini.com',
  },
  ULL: {
    code: 'ULL',
    name: 'Public Company with Unlimited Liability',
    description: 'Public limited company where member liability is not capped by shares.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / capreetiaggarwal.com',
  },
  ULT: {
    code: 'ULT',
    name: 'Private Company with Unlimited Liability',
    description: 'Private limited company where member liability is not capped by shares.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & cspratik.com / capreetiaggarwal.com',
  },
  FTC: {
    code: 'FTC',
    name: 'Subsidiary of a Foreign Company (Private)',
    description: 'Private limited company incorporated in India as a subsidiary of a foreign company.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & capreetiaggarwal.com / taxguru.in',
  },
  FLC: {
    code: 'FLC',
    name: 'Financial Lease Company (Public)',
    description: 'Public limited company engaged in financial leasing operations.',
    verificationStatus: 'documented',
    source: 'MCA CIN structure & taxguru.in',
  },
};

/**
 * Extended classification codes encountered in practice/industry guides that
 * warrant additional primary MCA schema verification (e.g., OPC).
 */
export const EXTENDED_COMPANY_TYPES: Record<string, CompanyTypeInfo> = {
  OPC: {
    code: 'OPC',
    name: 'One Person Company',
    description:
      'Single-member private company under Section 2(62) of the Companies Act, 2013.',
    verificationStatus: 'extended',
    source: 'Practitioner / incorporation guides (verify against primary MCA master schema)',
  },
};

export const ALL_COMPANY_TYPES: Record<string, CompanyTypeInfo> = {
  ...DOCUMENTED_COMPANY_TYPES,
  ...EXTENDED_COMPANY_TYPES,
};

export function lookupCompanyType(code: string): CompanyTypeInfo | undefined {
  return ALL_COMPANY_TYPES[code.toUpperCase()];
}
