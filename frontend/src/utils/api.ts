import axios from 'axios';

export const apiUrl = (path: string) => import.meta.env.VITE_API_PATH + path;

// A message that a visitor can understand
export function errorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'We cannot reach the server. Check your connection and try again.';
    return error.response.data?.message ?? 'Something went wrong. Please try again.';
  }
  return 'Something went wrong. Please try again.';
}
