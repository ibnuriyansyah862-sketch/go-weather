import apiClient from './client';
import type { ApiResponse, AirQualityWithLocation } from '../types';

export const getCurrentAirQuality = async (): Promise<AirQualityWithLocation[]> => {
  const res = await apiClient.get<ApiResponse<AirQualityWithLocation[]>>('/air-quality/current');
  return res.data.data;
};
