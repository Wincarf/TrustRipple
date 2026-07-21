
import { useState, useCallback } from 'react';
import type { ReputationNft, ReviewSubmission } from '../types';
import { ReviewType } from '../types';

export const MOCK_INITIAL_DATA: ReputationNft[] = [
  {
    id: 'nft_1',
    issuerAddress: 'rIssuer1...',
    targetAddress: 'rDemoRecipient',
    type: ReviewType.Positive,
    comment: 'Excellent freelancer, delivered on time and exceeded expectations. Highly recommended!',
    timestamp: '2023-10-26T10:00:00Z',
  },
  {
    id: 'nft_2',
    issuerAddress: 'rIssuer2...',
    targetAddress: 'rDemoRecipient',
    type: ReviewType.Positive,
    comment: 'Great communication and high-quality work.',
    timestamp: '2023-10-25T14:30:00Z',
  },
  {
    id: 'nft_3',
    issuerAddress: 'rIssuer3...',
    targetAddress: 'rDemoRecipient',
    type: ReviewType.Negative,
    comment: 'Missed the deadline and the final delivery was not as specified.',
    timestamp: '2023-09-15T18:00:00Z',
  },
  {
    id: 'nft_4',
    issuerAddress: 'rDemoRecipient',
    targetAddress: 'rDemoIssuer',
    type: ReviewType.Positive,
    comment: 'Paid promptly, clear instructions. A great client to work with.',
    timestamp: '2023-11-01T11:00:00Z',
  },
  {
    id: 'nft_5',
    issuerAddress: 'rIssuer4...',
    targetAddress: 'rDemoRecipient',
    type: ReviewType.Neutral,
    comment: 'Project was completed as requested.',
    timestamp: '2023-08-20T12:00:00Z',
  },
];

export const TRUST_SCORE_CONFIG = {
  baseScore: 100,
  positiveWeight: 10,
  negativeWeight: -5,
  neutralWeight: 0,
};

export const SCORE_THRESHOLDS = {
  excellent: 100,
  good: 50,
};

export const DEMO_ISSUER_ADDRESS = 'rDemoIssuer';

export const useMockXrpl = () => {
  const [reputationNfts, setReputationNfts] = useState<ReputationNft[]>(MOCK_INITIAL_DATA);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReputationForAddress = useCallback((address: string): Promise<ReputationNft[]> => {
    setIsLoading(true);
    setError(null);
    return new Promise((resolve) => {
      setTimeout(() => {
        const filteredNfts = reputationNfts
          .filter(nft => nft.targetAddress === address)
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setIsLoading(false);
        resolve(filteredNfts);
      }, 500);
    });
  }, [reputationNfts]);

  const issueReputation = useCallback((submission: ReviewSubmission): Promise<ReputationNft> => {
    setIsLoading(true);
    setError(null);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!submission.targetAddress || !submission.comment) {
            setError('Target address and comment cannot be empty.');
            setIsLoading(false);
            reject(new Error('Invalid submission data.'));
            return;
        }
        
        const newNft: ReputationNft = {
          ...submission,
          id: `nft_${Date.now()}`,
          timestamp: new Date().toISOString(),
        };

        setReputationNfts(prevNfts => [newNft, ...prevNfts]);
        setIsLoading(false);
        resolve(newNft);
      }, 750);
    });
  }, []);

  return { reputationNfts, fetchReputationForAddress, issueReputation, isLoading, error };
};
