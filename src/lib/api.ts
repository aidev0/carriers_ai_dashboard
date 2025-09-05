import { CallData, ApiResponse } from './types';

const CARRIERS_URL = process.env.CARRIERS_URL;
const API_KEY = process.env.API_KEY;

export async function fetchCarriersData(): Promise<CallData[]> {
  if (!CARRIERS_URL || !API_KEY) {
    throw new Error('CARRIERS_URL and API_KEY must be set in environment variables');
  }

  try {
    const response = await fetch(CARRIERS_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-API-KEY': API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Handle different response formats
    if (Array.isArray(data)) {
      return data;
    }
    
    if (data.data && Array.isArray(data.data)) {
      return data.data;
    }
    
    if (data.success === false) {
      throw new Error(data.message || 'API request failed');
    }

    return data.data || data || [];
  } catch (error) {
    console.error('Error fetching carriers data:', error);
    throw error;
  }
}

export async function fetchCallDetails(callId: string): Promise<CallData | null> {
  if (!CARRIERS_URL || !API_KEY) {
    throw new Error('CARRIERS_URL and API_KEY must be set in environment variables');
  }

  try {
    const response = await fetch(`${CARRIERS_URL}/${callId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-API-KEY': API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: CallData = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching call details:', error);
    throw error;
  }
}