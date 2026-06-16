import apiClient from './client';
import type { ApiResponse, EarthquakeData } from '../types';

export const getRecentEarthquakes = async (): Promise<EarthquakeData[]> => {
  const res = await apiClient.get<ApiResponse<EarthquakeData[]>>('/earthquakes/recent');
  return res.data.data;
};

export const getLatestEarthquakes = async (): Promise<EarthquakeData[]> => {
  const res = await apiClient.get<ApiResponse<EarthquakeData[]>>('/earthquakes/latest');
  return res.data.data;
};

export const getAllEarthquakes = async (params?: { days?: number; min_magnitude?: number }) => {
  const res = await apiClient.get('/earthquakes', { params });
  return res.data;
};
