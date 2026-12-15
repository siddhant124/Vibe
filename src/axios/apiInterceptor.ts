import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { BASE_URL } from './endpoints';

interface RetryAxiosRequestConfig extends AxiosRequestConfig {
  _retryCount?: number;
}

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
});

const MAX_RETRIES = 2;

api.interceptors.request.use(
  config => config,
  error => Promise.reject(error),
);

api.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const config = error.config as RetryAxiosRequestConfig | undefined;

    if (!config) {
      return Promise.reject(error);
    }

    if (error.response && error.response.status >= 400 && error.response.status < 500) {
      return Promise.reject(error);
    }

    config._retryCount = config._retryCount ?? 0;

    if (config._retryCount >= MAX_RETRIES || error.code === 'ECONNABORTED') {
      return Promise.reject(error);
    }

    config._retryCount += 1;

    await new Promise<void>(resolve => setTimeout(resolve, 350));

    return api(config);
  },
);

export default api;
