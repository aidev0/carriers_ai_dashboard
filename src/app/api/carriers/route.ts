import { NextRequest, NextResponse } from 'next/server';
import { fetchCarriersData } from '@/lib/api';

export async function GET(request: NextRequest) {
  try {
    const data = await fetchCarriersData();
    
    return NextResponse.json({
      success: true,
      data: data,
      message: 'Carriers data fetched successfully'
    });
  } catch (error) {
    console.error('API Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        data: [],
        message: error instanceof Error ? error.message : 'Failed to fetch carriers data'
      },
      { status: 500 }
    );
  }
}