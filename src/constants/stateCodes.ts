export interface StateCodeInfo {
  code: string;
  name: string;
  source: string;
  note?: string;
}

/**
 * MCA CIN 2-letter State / Union Territory codes (positions 7–8).
 *
 * Includes codes documented across MCA publications, ROC jurisdiction tables,
 * and government VAT/GST/ROC reference lists (e.g. CG/CT, OD/OR, UK/UT, TS/TG).
 * Dadra & Nagar Haveli (DN) and Daman & Diu (DD) are tracked separately;
 * "DH" is NOT a valid MCA CIN state code.
 */
export const MCA_STATE_CODES: Record<string, StateCodeInfo> = {
  AN: {
    code: 'AN',
    name: 'Andaman and Nicobar Islands',
    source: 'MCA / ROC Chennai jurisdiction & ddvat.gov.in reference',
  },
  AP: {
    code: 'AP',
    name: 'Andhra Pradesh',
    source: 'MCA / ROC Vijayawada jurisdiction & ddvat.gov.in reference',
  },
  AR: {
    code: 'AR',
    name: 'Arunachal Pradesh',
    source: 'MCA / ROC Guwahati jurisdiction & ddvat.gov.in reference',
  },
  AS: {
    code: 'AS',
    name: 'Assam',
    source: 'MCA / ROC Guwahati jurisdiction & ddvat.gov.in reference',
  },
  BH: {
    code: 'BH',
    name: 'Bihar',
    source: 'MCA / ROC Patna alternate state code (payglocal / MCA filings)',
    note: 'Alternate MCA code for Bihar alongside BR.',
  },
  BR: {
    code: 'BR',
    name: 'Bihar',
    source: 'MCA / ROC Patna jurisdiction & ddvat.gov.in reference',
  },
  CG: {
    code: 'CG',
    name: 'Chhattisgarh',
    source: 'MCA publications / ROC Bilaspur jurisdiction',
  },
  CH: {
    code: 'CH',
    name: 'Chandigarh',
    source: 'MCA / ROC Chandigarh jurisdiction & ddvat.gov.in reference',
  },
  CT: {
    code: 'CT',
    name: 'Chhattisgarh',
    source: 'MCA / ROC Bilaspur & ddvat.gov.in reference',
  },
  DD: {
    code: 'DD',
    name: 'Daman and Diu',
    source: 'MCA / ROC Ahmedabad jurisdiction & ddvat.gov.in reference',
    note: 'Distinct from DN (Dadra and Nagar Haveli) despite the 2020 UT merger.',
  },
  DL: {
    code: 'DL',
    name: 'Delhi',
    source: 'MCA / ROC Delhi jurisdiction & ddvat.gov.in reference',
  },
  DN: {
    code: 'DN',
    name: 'Dadra and Nagar Haveli',
    source: 'MCA / ROC Ahmedabad jurisdiction & ddvat.gov.in reference',
    note: 'Distinct from DD (Daman and Diu); DH is not a valid MCA state code.',
  },
  GA: {
    code: 'GA',
    name: 'Goa',
    source: 'MCA / ROC Goa jurisdiction & ddvat.gov.in reference',
  },
  GJ: {
    code: 'GJ',
    name: 'Gujarat',
    source: 'MCA / ROC Ahmedabad jurisdiction & ddvat.gov.in reference',
  },
  HP: {
    code: 'HP',
    name: 'Himachal Pradesh',
    source: 'MCA / ROC Himachal Pradesh jurisdiction & ddvat.gov.in reference',
  },
  HR: {
    code: 'HR',
    name: 'Haryana',
    source: 'MCA / ROC Delhi & Haryana jurisdiction & ddvat.gov.in reference',
  },
  JH: {
    code: 'JH',
    name: 'Jharkhand',
    source: 'MCA / ROC Ranchi jurisdiction & ddvat.gov.in reference',
  },
  JK: {
    code: 'JK',
    name: 'Jammu and Kashmir',
    source: 'MCA / ROC Jammu jurisdiction & ddvat.gov.in reference',
  },
  KA: {
    code: 'KA',
    name: 'Karnataka',
    source: 'MCA / ROC Bengaluru jurisdiction & ddvat.gov.in reference',
  },
  KL: {
    code: 'KL',
    name: 'Kerala',
    source: 'MCA / ROC Ernakulam jurisdiction & ddvat.gov.in reference',
  },
  LA: {
    code: 'LA',
    name: 'Ladakh',
    source: 'MCA / ROC Jammu & Ladakh UT code post-2019 reorganization',
  },
  LD: {
    code: 'LD',
    name: 'Lakshadweep',
    source: 'MCA / ROC Ernakulam jurisdiction & ddvat.gov.in reference',
  },
  ME: {
    code: 'ME',
    name: 'Meghalaya',
    source: 'MCA / ROC Shillong alternate code (payglocal / MCA filings)',
  },
  MH: {
    code: 'MH',
    name: 'Maharashtra',
    source: 'MCA / ROC Mumbai & Pune jurisdiction & ddvat.gov.in reference',
  },
  MI: {
    code: 'MI',
    name: 'Mizoram',
    source: 'MCA / ROC Shillong alternate code (payglocal / MCA filings)',
  },
  ML: {
    code: 'ML',
    name: 'Meghalaya',
    source: 'MCA / ROC Shillong jurisdiction & ddvat.gov.in reference',
  },
  MN: {
    code: 'MN',
    name: 'Manipur',
    source: 'MCA / ROC Shillong jurisdiction & ddvat.gov.in reference',
  },
  MP: {
    code: 'MP',
    name: 'Madhya Pradesh',
    source: 'MCA / ROC Gwalior jurisdiction & ddvat.gov.in reference',
  },
  MZ: {
    code: 'MZ',
    name: 'Mizoram',
    source: 'MCA / ROC Shillong jurisdiction & ddvat.gov.in reference',
  },
  NL: {
    code: 'NL',
    name: 'Nagaland',
    source: 'MCA / ROC Shillong jurisdiction & ddvat.gov.in reference',
  },
  OD: {
    code: 'OD',
    name: 'Odisha',
    source: 'MCA publications / ROC Cuttack',
  },
  OR: {
    code: 'OR',
    name: 'Odisha',
    source: 'MCA / ROC Cuttack jurisdiction & ddvat.gov.in reference',
  },
  PB: {
    code: 'PB',
    name: 'Punjab',
    source: 'MCA / ROC Chandigarh jurisdiction & ddvat.gov.in reference',
  },
  PY: {
    code: 'PY',
    name: 'Puducherry',
    source: 'MCA / ROC Puducherry jurisdiction & ddvat.gov.in reference',
  },
  RJ: {
    code: 'RJ',
    name: 'Rajasthan',
    source: 'MCA / ROC Jaipur jurisdiction & ddvat.gov.in reference',
  },
  SK: {
    code: 'SK',
    name: 'Sikkim',
    source: 'MCA / Sikkim state registration & ddvat.gov.in reference',
  },
  TG: {
    code: 'TG',
    name: 'Telangana',
    source: 'MCA / ROC Hyderabad filings (Telangana)',
  },
  TN: {
    code: 'TN',
    name: 'Tamil Nadu',
    source: 'MCA / ROC Chennai & Coimbatore jurisdiction & ddvat.gov.in reference',
  },
  TR: {
    code: 'TR',
    name: 'Tripura',
    source: 'MCA / ROC Shillong jurisdiction & ddvat.gov.in reference',
  },
  TS: {
    code: 'TS',
    name: 'Telangana',
    source: 'MCA publications / ROC Hyderabad & ddvat.gov.in reference',
  },
  UK: {
    code: 'UK',
    name: 'Uttarakhand',
    source: 'MCA publications / ROC Uttarakhand',
  },
  UP: {
    code: 'UP',
    name: 'Uttar Pradesh',
    source: 'MCA / ROC Kanpur jurisdiction & ddvat.gov.in reference',
  },
  UT: {
    code: 'UT',
    name: 'Uttarakhand',
    source: 'MCA / ROC Uttarakhand & ddvat.gov.in reference',
  },
  WB: {
    code: 'WB',
    name: 'West Bengal',
    source: 'MCA / ROC Kolkata jurisdiction & ddvat.gov.in reference',
  },
};

export function lookupStateCode(code: string): StateCodeInfo | undefined {
  return MCA_STATE_CODES[code.toUpperCase()];
}
