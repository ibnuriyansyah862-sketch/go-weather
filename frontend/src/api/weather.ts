import apiClient from './client';
import type { ApiResponse, WeatherWithLocation } from '../types';

export const getCurrentWeather = async (): Promise<WeatherWithLocation[]> => {
  const res = await apiClient.get<ApiResponse<WeatherWithLocation[]>>('/weather/current');
  return res.data.data;
};

export const refreshWeather = async (locationId: number): Promise<WeatherWithLocation> => {
  const res = await apiClient.get<ApiResponse<WeatherWithLocation>>(`/weather/${locationId}/refresh`);
  return res.data.data;
};
