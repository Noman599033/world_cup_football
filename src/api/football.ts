import axios from 'axios';

export const BASE_URL = '/api/v4';

export const footballApi = axios.create({
  baseURL: BASE_URL,
});

const waitForRateLimit = (retryCount: number) => {
  const delay = Math.min(1000 * Math.pow(2, retryCount), 30000);
  return new Promise(resolve => setTimeout(resolve, delay));
};

const axiosWithRetry = async (requestFn: () => Promise<any>, retryCount = 0): Promise<any> => {
  try {
    return await requestFn();
  } catch (error: any) {
    if (error.response?.status === 429 && retryCount < 3) {
      await waitForRateLimit(retryCount);
      return axiosWithRetry(requestFn, retryCount + 1);
    }
    throw error;
  }
};

export const fetchTournamentDetails = async () => {
  const response = await axiosWithRetry(() => footballApi.get(`/competitions/WC`));
  return response.data;
};

export const fetchGroupStandings = async () => {
  const response = await axiosWithRetry(() => footballApi.get(`/competitions/WC/standings`));
  return response.data;
};

export const fetchAllMatches = async () => {
  const response = await axiosWithRetry(() => footballApi.get(`/competitions/WC/matches`));
  return response.data;
};

export const fetchTeamDetails = async (id: number) => {
  const response = await axiosWithRetry(() => footballApi.get(`/teams/${id}`));
  return response.data;
};

export const fetchTopScorers = async () => {
  const response = await axiosWithRetry(() => footballApi.get(`/competitions/WC/scorers`));
  return response.data;
};
