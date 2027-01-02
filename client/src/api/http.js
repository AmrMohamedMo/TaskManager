import axios from 'axios';

export const http = axios.create({
  baseURL: '/api/v1',
  withCredentials: true,
});

export function getApiError(err) {
  const error = err?.response?.data?.error;
  return {
    status: err?.response?.status ?? null,
    code: error?.code ?? 'NETWORK_ERROR',
    message: error?.message ?? 'Cannot reach the server. Check your connection and try again.',
    details: error?.details ?? [],
  };
}
