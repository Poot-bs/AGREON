// ========================================
// AGREON — API Client Simulator
// ========================================

/**
 * Simulates network latency and potential failures for realistic API interactions.
 */
export const apiClient = {
  get: async <T>(data: T, delay: number = 800, shouldFail: boolean = false): Promise<T> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) {
          reject(new Error('Network request failed'));
        } else {
          resolve(data);
        }
      }, delay + Math.random() * 500); // Add jitter for realism
    });
  },

  post: async <T, U = any>(_data: U, responseData: T, delay: number = 1000, shouldFail: boolean = false): Promise<T> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) {
          reject(new Error('Internal Server Error'));
        } else {
          resolve(responseData);
        }
      }, delay + Math.random() * 500);
    });
  },
};
