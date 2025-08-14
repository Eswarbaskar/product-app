
import { apiClient } from './apiClient';
import type { Product } from '../types';

export async function fetchProducts(): Promise<Product[]> {
  return apiClient<Product[]>('/api/Item/GetItems');
}


export async function addProducts(): Promise<Product[]> {
  return apiClient<Product[]>('/api/Item/addItems');
}