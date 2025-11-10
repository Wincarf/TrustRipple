
import React, { useMemo } from 'react';
import type { ReputationNft } from '../types';
import { ReviewType } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { MinusCircleIcon } from './icons/MinusCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface ProfileDashboardProps {
  address: string;
  reputationData: ReputationNft[];
}

const ReputationCard: React.FC<{ nft: ReputationNft }> = ({ nft }) => {
  const typeDetails = {
    [ReviewType.Positive]: {
      icon: <CheckCircleIcon className="w-6 h-6 text-green-500" />,
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30',
      textColor: 'text-green-400'
    },
    [ReviewType.Neutral]: {
      icon: <MinusCircleIcon className="w-6 h-6 text-yellow-500" />,
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/30',
      textColor: 'text-yellow-400'
    },
    [ReviewType.Negative]: {
      icon: <XCircleIcon className="w-6 h-6 text-red-500" />,
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30',
      textColor: 'text-red-400'
    },
  }[nft.type];

  return (
    <div className={`p-4 rounded-lg border ${typeDetails.borderColor} ${typeDetails.bgColor} transition-shadow hover:shadow-lg`}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">{typeDetails.icon}</div>
        <div className="flex-grow">
          <div className="flex justify-between items-center">
            <p className={`font-bold text-sm ${typeDetails.textColor}`}>{nft.type} Review</p>
            <p className="text-xs text-gray-500">{new Date(nft.timestamp).toLocaleDateString()}</p>
          </div>
          <p className="mt-2 text-gray-300 text-sm">"{nft.comment}"</p>
          <p className="mt-3 text-xs text-gray-500 truncate">
            <span className="font-semibold text-gray-400">From:</span> {nft.issuerAddress}
          </p>
        </div>
      </div>
    </div>
  );
};

export const ProfileDashboard: React.FC<ProfileDashboardProps> = ({ address, reputationData }) => {
  const trustScore = useMemo(() => {
    return reputationData.reduce((score, nft) => {
      if (nft.type === ReviewType.Positive) return score + 10;
      if (nft.type === ReviewType.Negative) return score - 5;
      return score;
    }, 100); // Base score
  }, [reputationData]);

  const scoreColor = trustScore >= 100 ? 'text-green-500' : trustScore > 50 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="space-y-6">
      <div className="bg-dark-card rounded-xl shadow-lg p-6 border border-dark-border">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-grow">
            <h2 className="text-sm font-medium text-gray-400">Reputation Profile</h2>
            <p className="text-lg md:text-xl font-mono text-white break-all">{address}</p>
          </div>
          <div className="text-center p-4 border border-dark-border rounded-lg bg-dark-bg w-full md:w-auto">
            <h3 className="text-sm font-medium text-gray-400">Trust Score</h3>
            <p className={`text-5xl font-bold ${scoreColor}`}>{trustScore}</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4 text-white">Reputation History ({reputationData.length})</h3>
        {reputationData.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {reputationData.map(nft => (
              <ReputationCard key={nft.id} nft={nft} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border-2 border-dashed border-dark-border rounded-lg">
            <p className="text-gray-500">No reputation history found for this address.</p>
          </div>
        )}
      </div>
    </div>
  );
};
