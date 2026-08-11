export interface ApiError {
  message: string;
  response: unknown;
  status: number | null;
}

export interface ApiEndpoint {
  url: string;
  method: string;
}

export interface AuthResponse {
  token?: string;
  message?: string;
  user?: Record<string, unknown>;
  [key: string]: unknown;
}
