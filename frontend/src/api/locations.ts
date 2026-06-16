import apiClient from './client';
import type { ApiResponse, Location } from '../types';

export const getLocations = async (params?: { search?: string; province?: string; city?: string }): Promise<Location[]> => {
  const res = await apiClient.get<ApiResponse<Location[]>>('/locations', { params });
  return res.data.data;
};

export const getProvinces = async (): Promise<string[]> => {
  const res = await apiClient.get<ApiResponse<string[]>>('/locations/provinces');
  return res.data.data;
};

export const createLocation = async (data: Partial<Location>): Promise<Location> => {
  const res = await apiClient.post<ApiResponse<Location>>('/locations', data);
  return res.data.data;
};

export const updateLocation = async (id: number, data: Partial<Location>): Promise<Location> => {
  const res = await apiClient.put<ApiResponse<Location>>(`/locations/${id}`, data);
  return res.data.data;
};

export const deleteLocation = async (id: number): Promise<void> => {
  await apiClient.delete(`/locations/${id}`);
};
