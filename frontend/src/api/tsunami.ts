import apiClient from './client';
import type { ApiResponse, TsunamiAlert } from '../types';

export const getActiveTsunamiAlerts = async (): Promise<TsunamiAlert[]> => {
  const res = await apiClient.get<ApiResponse<TsunamiAlert[]>>('/tsunami/active');
  return res.data.data;
};

export const getTsunamiHistory = async (): Promise<TsunamiAlert[]> => {
  const res = await apiClient.get<ApiResponse<TsunamiAlert[]>>('/tsunami/history');
  return res.data.data;
};
