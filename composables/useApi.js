import { useFetch } from '#app'

export const useApi = () => {
  const config = useRuntimeConfig();

  const apiFetch = (url, options = {}) => {
    return useFetch(url, {
      baseURL: config.public.apiBase,
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
  };

  return {
    get: (url, options) => apiFetch(url, { ...options, method: 'GET' }),
    post: (url, body, options) => apiFetch(url, { ...options, method: 'POST', body }),
    put: (url, body, options) => apiFetch(url, { ...options, method: 'PUT', body }),
    delete: (url, options) => apiFetch(url, { ...options, method: 'DELETE' }),
  };
};