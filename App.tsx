
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ProfileDashboard } from './components/ProfileDashboard';
import { IssueReviewModal } from './components/IssueReviewModal';
import { useMockXrpl } from './hooks/useMockXrpl';
import type { ReputationNft, ReviewSubmission } from './types';
import { PlusIcon } from './components/icons/PlusIcon';

const App: React.FC = () => {
  const { reputationNfts, fetchReputationForAddress, issueReputation, isLoading, error } = useMockXrpl();
  const [currentAddress, setCurrentAddress] = useState<string>('');
  const [searchedAddress, setSearchedAddress] = useState<string>('');
  const [profileData, setProfileData] = useState<ReputationNft[] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleSearch = useCallback(async () => {
    if (!currentAddress.trim()) {
      setProfileData(null);
      setSearchedAddress('');
      return;
    }
    const data = await fetchReputationForAddress(currentAddress);
    setProfileData(data);
    setSearchedAddress(currentAddress);
  }, [currentAddress, fetchReputationForAddress]);

  const handleIssueReview = async (submission: ReviewSubmission) => {
    await issueReputation(submission);
    setIsModalOpen(false);
    // Refresh data if viewing the affected profile
    if (submission.targetAddress === searchedAddress) {
      const data = await fetchReputationForAddress(searchedAddress);
      setProfileData(data);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="bg-dark-card rounded-xl shadow-2xl p-6 md:p-8 border border-dark-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">XRPL Reputation Dashboard</h1>
              <p className="text-gray-400 mt-1">Enter an XRPL address to view its trust profile.</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-2 bg-brand-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-transform transform hover:scale-105 w-full md:w-auto"
            >
              <PlusIcon />
              Issue Review
            </button>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={currentAddress}
              onChange={(e) => setCurrentAddress(e.target.value)}
              placeholder="rP... or enter 'rDemoIssuer' for sample"
              className="flex-grow bg-gray-900 border border-dark-border text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-brand-primary focus:outline-none transition"
            />
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="bg-brand-accent hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Loading...' : 'View Profile'}
            </button>
          </div>
        </div>

        <div className="mt-8">
          {error && <div className="text-red-500 text-center p-4 bg-red-900/20 rounded-lg">{error}</div>}
          
          {profileData ? (
            <ProfileDashboard address={searchedAddress} reputationData={profileData} />
          ) : (
            <div className="text-center py-16 text-gray-500">
              <p>Enter an XRPL address to see its reputation profile.</p>
              <p className="text-sm">Try `rDemoIssuer` or `rDemoRecipient` to see mock data.</p>
            </div>
          )}
        </div>
      </main>
      
      <IssueReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleIssueReview}
        issuerAddress="rDemoIssuer" // In a real app, this would be the connected wallet
      />
    </div>
  );
};

export default App;
