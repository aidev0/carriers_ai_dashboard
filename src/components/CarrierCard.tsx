'use client';

import { CallData } from '@/lib/types';

interface CarrierCardProps {
  callData: CallData;
  onClick: (callData: CallData) => void;
}

export default function CarrierCard({ callData, onClick }: CarrierCardProps) {
  const formatDate = (dateObj: { $date: string } | string) => {
    try {
      let dateString: string;
      
      if (typeof dateObj === 'string') {
        dateString = dateObj;
      } else if (dateObj && dateObj.$date) {
        dateString = dateObj.$date;
      } else {
        return 'Invalid Date';
      }
      
      const date = new Date(dateString);
      
      if (isNaN(date.getTime())) {
        return 'Invalid Date';
      }
      
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case 'positive':
        return 'bg-green-100 text-green-800';
      case 'negative':
        return 'bg-red-100 text-red-800';
      case 'neutral':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'negotiation':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow duration-200 border border-gray-200"
      onClick={() => onClick(callData)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Call ID: {callData.run_id.slice(0, 8)}...
          </h3>
          <div className="flex gap-2 mb-3">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(callData.sentiment)}`}>
              {callData.sentiment}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(callData.loads_status)}`}>
              {callData.loads_status}
            </span>
          </div>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-gray-600 line-clamp-3">
          {callData.summary}
        </p>
      </div>
      
      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>Load: {callData.loads_discussed}</span>
        <span>{formatDate(callData.created_at)}</span>
      </div>
    </div>
  );
}