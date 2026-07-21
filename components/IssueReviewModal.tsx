
import { useState } from 'react';
import type { ReviewSubmission } from '../types';
import { ReviewType } from '../types';

interface IssueReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (submission: ReviewSubmission) => void;
  issuerAddress: string;
}

const REVIEW_TYPE_OPTIONS = [
  { key: 'Positive', value: ReviewType.Positive, label: 'Positive' },
  { key: 'Neutral', value: ReviewType.Neutral, label: 'Neutral' },
  { key: 'Negative', value: ReviewType.Negative, label: 'Negative' },
];

export const IssueReviewModal: React.FC<IssueReviewModalProps> = ({ isOpen, onClose, onSubmit, issuerAddress }) => {
  const [targetAddress, setTargetAddress] = useState('');
  const [reviewType, setReviewType] = useState<ReviewType>(ReviewType.Positive);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetAddress.trim() || !comment.trim()) {
      alert("Please fill in all fields.");
      return;
    }
    onSubmit({
      issuerAddress,
      targetAddress,
      type: reviewType,
      comment,
    });
    
    setTargetAddress('');
    setReviewType(ReviewType.Positive);
    setComment('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4">
      <div className="bg-dark-card rounded-xl shadow-2xl p-6 md:p-8 border border-dark-border w-full max-w-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Issue Reputation NFT</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="targetAddress" className="block text-sm font-medium text-gray-300 mb-1">Recipient's XRPL Address</label>
            <input
              id="targetAddress"
              type="text"
              value={targetAddress}
              onChange={(e) => setTargetAddress(e.target.value)}
              placeholder="rRecipientAddress..."
              className="w-full bg-gray-900 border border-dark-border text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-brand-primary focus:outline-none transition"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Review Type</label>
            <div className="grid grid-cols-3 gap-2">
              {REVIEW_TYPE_OPTIONS.map(option => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setReviewType(option.value)}
                  className={`py-2 px-4 rounded-lg text-sm font-semibold transition ${
                    reviewType === option.value
                      ? 'bg-brand-primary text-white'
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-gray-300 mb-1">Comment (Memo)</label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder="Describe the interaction..."
              className="w-full bg-gray-900 border border-dark-border text-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-brand-primary focus:outline-none transition"
              required
            ></textarea>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-brand-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
