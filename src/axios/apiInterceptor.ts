import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { BASE_URL } from './endpoints';

interface RetryAxiosRequestConfig extends AxiosRequestConfig {
  _retryCount?: number;
}

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // default timeout
});

const MAX_RETRIES = 3;

/**
 * Request Interceptor
 */
api.interceptors.request.use(
  config => {
    const fullUrl = config.url?.startsWith('https:')
      ? config.url
      : `${config.baseURL}${config.url}`;

    console.log(
      `📤 Request: ${config.method?.toUpperCase()} ${fullUrl} ⏱ Timeout: ${
        config.timeout
      }`,
    );
    if (config.data) {
      console.log('📦 Request Body:');
      console.log(config.data);
    }

    return config;
  },
  error => Promise.reject(error),
);

/**
 * Response Interceptor
 */
api.interceptors.response.use(
  response => {
    const fullUrl = response.config.url?.startsWith('https:')
      ? response.config.url
      : `${response.config.baseURL}${response.config.url}`;
    console.log(`📥 Response: ${response.status} ${fullUrl}`);

    return response;
  },
  async (error: AxiosError) => {
    const config = error.config as RetryAxiosRequestConfig | undefined;

    if (!config) {
      return Promise.reject(error);
    }

    config._retryCount = config._retryCount ?? 0;

    if (config._retryCount >= MAX_RETRIES) {
      console.log('❌ Retry limit reached');
      return Promise.reject(error);
    }

    // Optional: do not retry on timeout
    if (error.code === 'ECONNABORTED') {
      console.log('⏱ Request timed out — no retry');
      return Promise.reject(error);
    }

    config._retryCount += 1;

    console.log(
      `🔁 Retry ${
        config._retryCount
      }/${MAX_RETRIES}: ${config.method?.toUpperCase()} ${config.url}`,
    );

    await new Promise(resolve => setTimeout(resolve, 500));

    return api(config);
  },
);

export default api;
