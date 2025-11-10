
export enum ReviewType {
  Positive = 'Positive',
  Neutral = 'Neutral',
  Negative = 'Negative',
}

export interface ReputationNft {
  id: string;
  issuerAddress: string;
  targetAddress: string;
  type: ReviewType;
  comment: string;
  timestamp: string; // ISO 8601 format
}

export interface ReviewSubmission {
  issuerAddress: string;
  targetAddress: string;
  type: ReviewType;
  comment: string;
}
