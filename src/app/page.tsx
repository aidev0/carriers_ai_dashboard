'use client';

import { useState, useEffect } from 'react';
import { CallData } from '@/lib/types';
import CarrierCard from '@/components/CarrierCard';
import CallDetailsModal from '@/components/CallDetailsModal';

export default function Home() {
  const [callsData, setCallsData] = useState<CallData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCall, setSelectedCall] = useState<CallData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('/api/carriers');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
          setCallsData(data.data);
        } else {
          throw new Error(data.message || 'Failed to fetch data');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching data:', err);
        
        setCallsData([
          {
            _id: "sample_document_id",
            run_id: "0f463222-9bdb-49d7-8905-ba010bc97afc",
            sentiment: "Neutral",
            summary: "The user called ACME Logistics to find available freight loads. The assistant verified the user's MC number (123456) for B MARRON LOGISTICS LLC. The user has a dry van and can pick up from around San Francisco. The assistant found a load from Sacramento, CA to Reno, NV, paying $675. The user negotiated for higher rates, but the assistant's best offer was $796. The call ended with the assistant transferring the user to the dispatch manager.",
            loads_discussed: "LOAD-014",
            loads_status: "Negotiation",
            created_at: {
              $date: "2025-09-05T19:07:46.944Z"
            }
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCardClick = (callData: CallData) => {
    setSelectedCall(callData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCall(null);
  };

  const refreshData = async () => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('/api/carriers');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
          setCallsData(data.data);
        } else {
          throw new Error(data.message || 'Failed to fetch data');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    await fetchData();
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Carriers AI Dashboard</h1>
          <p className="text-gray-600 mt-2">View and manage carrier call data</p>
        </div>
        <button
          onClick={refreshData}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Refresh Data
        </button>
      </div>

      {error && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                API Connection Issue
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>{error}</p>
                <p className="mt-2">Showing sample data instead. Please check your API configuration.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{callsData.length}</div>
              <div className="text-sm text-gray-600">Total Calls</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {callsData.filter(call => call.sentiment === 'Positive').length}
              </div>
              <div className="text-sm text-gray-600">Positive Sentiment</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {callsData.filter(call => call.loads_status === 'Negotiation').length}
              </div>
              <div className="text-sm text-gray-600">In Negotiation</div>
            </div>
          </div>
        </div>
      </div>

      {callsData.length === 0 ? (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v1M7 8h10" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No call data</h3>
          <p className="mt-1 text-sm text-gray-500">
            No carrier calls found. Check your API configuration or try refreshing.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {callsData.map((callData) => (
            <CarrierCard
              key={callData._id}
              callData={callData}
              onClick={handleCardClick}
            />
          ))}
        </div>
      )}

      <CallDetailsModal
        callData={selectedCall}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}