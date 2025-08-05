export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
  score?: number;
  voted?: 1 | -1;
}

export interface Vote {
  id: number;
  image_id: string;
  sub_id: string;
  value: 1 | -1;
  created_at: string;
  image?: {
    id: string;
    url: string;
  };
}

export interface VoteResponse {
  message: string;
  id: number;
  image_id: string;
  sub_id: string;
  value: 1 | -1;
  country_code: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
}