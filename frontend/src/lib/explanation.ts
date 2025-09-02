import api from './api';
import { CreateExplanationData, UpdateExplanationData, Explanation, ExplanationResponse, ExplanationFilters } from '../types/explanation';
import { ApiResponse } from '../types/auth';

export const explanationService = {
  // Create a new explanation
  async createExplanation(data: CreateExplanationData): Promise<Explanation> {
    const response = await api.post<ApiResponse<{ explanation: Explanation }>>('/explanations', data);
    return response.data.data.explanation;
  },

  // Get all public explanations with filters
  async getAllExplanations(filters: ExplanationFilters = {}): Promise<ExplanationResponse> {
    const params = new URLSearchParams();
    
    if (filters.search) params.append('search', filters.search);
    if (filters.difficulty) params.append('difficulty', filters.difficulty);
    if (filters.programmingLanguage) params.append('programmingLanguage', filters.programmingLanguage);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());

    const response = await api.get<ApiResponse<ExplanationResponse>>(`/explanations?${params.toString()}`);
    return response.data.data;
  },

  // Get current user's explanations
  async getMyExplanations(page = 1, limit = 10): Promise<ExplanationResponse> {
    const response = await api.get<ApiResponse<ExplanationResponse>>(`/explanations/my?page=${page}&limit=${limit}`);
    return response.data.data;
  },

  // Get explanation by ID
  async getExplanationById(id: string): Promise<Explanation> {
    const response = await api.get<ApiResponse<{ explanation: Explanation }>>(`/explanations/${id}`);
    return response.data.data.explanation;
  },

  // Update explanation
  async updateExplanation(id: string, data: UpdateExplanationData): Promise<Explanation> {
    const response = await api.put<ApiResponse<{ explanation: Explanation }>>(`/explanations/${id}`, data);
    return response.data.data.explanation;
  },

  // Delete explanation
  async deleteExplanation(id: string): Promise<void> {
    await api.delete(`/explanations/${id}`);
  },

  // Toggle like on explanation
  async toggleLike(id: string): Promise<Explanation> {
    const response = await api.post<ApiResponse<{ explanation: Explanation }>>(`/explanations/${id}/like`);
    return response.data.data.explanation;
  },

  // Search explanations
  async searchExplanations(searchTerm: string, page = 1, limit = 10): Promise<ExplanationResponse> {
    const response = await api.get<ApiResponse<ExplanationResponse>>(`/explanations/search?q=${encodeURIComponent(searchTerm)}&page=${page}&limit=${limit}`);
    return response.data.data;
  },
};
