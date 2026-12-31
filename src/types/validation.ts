export type EntityType = 'Company' | 'LLP' | 'Unknown';

export type ListingStatus = 'Listed' | 'Unlisted' | 'Not Applicable';

export interface CinSegment {
  label: string;
  value: string;
  position: string;
  valid: boolean;
  description: string;
  note?: string;
}

export interface LlpinSegment {
  label: string;
  value: string;
  position: string;
  valid: boolean;
  description: string;
}

export interface ValidationResult {
  id: string;
  lineNumber: number;
  rawInput: string;
  normalizedInput: string;
  entityType: EntityType;
  isValid: boolean;
  isDuplicate: boolean;
  duplicateOfLine?: number;
  listingStatus: ListingStatus;
  stateCode?: string;
  stateName?: string;
  incorporationYear?: number;
  industryCode?: string;
  companyTypeCode?: string;
  companyTypeName?: string;
  companyTypeVerification?: 'documented' | 'extended';
  registrationNumber?: string;
  errors: string[];
  notes: string[];
  segments: CinSegment[] | LlpinSegment[];
}

export interface SummaryStats {
  total: number;
  valid: number;
  invalid: number;
  companies: number;
  llps: number;
  duplicates: number;
}

export type FilterStatus = 'all' | 'valid' | 'invalid' | 'company' | 'llp';
