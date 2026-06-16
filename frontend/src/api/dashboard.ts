import apiClient from './client';
import type { ApiResponse, DashboardSummary, MapData } from '../types';

export const getDashboardSummary = async (): Promise<DashboardSummary> => {
  const res = await apiClient.get<ApiResponse<DashboardSummary>>('/dashboard/summary');
  return res.data.data;
};

export const getMapData = async (): Promise<MapData> => {
  const res = await apiClient.get<ApiResponse<MapData>>('/dashboard/map-data');
  return res.data.data;
};
