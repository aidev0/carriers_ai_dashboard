export interface CallData {
  _id: string;
  run_id: string;
  sentiment: string;
  summary: string;
  loads_discussed: string;
  loads_status: string;
  created_at: {
    $date: string;
  } | string;
}

export interface ApiResponse {
  data: CallData[];
  success: boolean;
  message?: string;
}