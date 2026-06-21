import axios from 'axios';

export const BASE_URL = '/api/v4';
export const API_TOKEN = '4ac095f9a3104f5faf9029514b7ade69';

export const footballApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    'X-Auth-Token': API_TOKEN,
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache',
    'Expires': '0'
  }
});

export const fetchTournamentDetails = async () => {
  const response = await footballApi.get(`/competitions/WC?t=${new Date().getTime()}`);
  return response.data;
};

export const fetchGroupStandings = async () => {
  const response = await footballApi.get(`/competitions/WC/standings?t=${new Date().getTime()}`);
  return response.data;
};

export const fetchAllMatches = async () => {
  const response = await footballApi.get(`/competitions/WC/matches?t=${new Date().getTime()}`);
  return response.data;
};

export const fetchTeamDetails = async (id: number) => {
  const response = await footballApi.get(`/teams/${id}?t=${new Date().getTime()}`);
  return response.data;
};

export const fetchTopScorers = async () => {
  const response = await footballApi.get(`/competitions/WC/scorers?limit=500&t=${new Date().getTime()}`);
  return response.data;
};
