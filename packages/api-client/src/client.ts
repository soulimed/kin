export interface ApiConfig {
  baseUrl: string;
  timeout?: number;
  headers?: Record<string, string>;
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiClient {
  get<T>(path: string, params?: Record<string, string>): Promise<T>;
  post<T>(path: string, body?: unknown): Promise<T>;
  put<T>(path: string, body?: unknown): Promise<T>;
  delete<T>(path: string): Promise<T>;
  healthCheck(): Promise<{ status: string; version: string }>;
}

export function createApiClient(config: ApiConfig): ApiClient {
  const { baseUrl, timeout = 15000, headers: defaultHeaders = {} } = config;

  async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const url = `${baseUrl}${path}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...defaultHeaders,
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      if (!res.ok) {
        const errorBody = await res.json().catch(() => ({}));
        const apiError: ApiError = {
          status: res.status,
          code: (errorBody as Record<string, string>).code ?? 'UNKNOWN',
          message: (errorBody as Record<string, string>).message ?? res.statusText,
          details: (errorBody as Record<string, unknown>).details,
        };
        throw apiError;
      }

      return (await res.json()) as T;
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    get: <T>(path: string, params?: Record<string, string>) => {
      const query = params ? `?${new URLSearchParams(params)}` : '';
      return request<T>('GET', `${path}${query}`);
    },
    post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
    put: <T>(path: string, body?: unknown) => request<T>('PUT', path, body),
    delete: <T>(path: string) => request<T>('DELETE', path),
    healthCheck: () => request<{ status: string; version: string }>('GET', '/health'),
  };
}
