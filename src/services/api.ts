import axios from 'axios';
import type { AnalysisResult, ComplianceCheckResult, ContentData } from '../types';

const API_BASE_URL = 'http://localhost:8000/api'; // Change this to your backend URL

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export const analyzeContent = async (content: ContentData): Promise<AnalysisResult> => {
  const formData = new FormData();
  
  if (content.text) formData.append('text', content.text);
  if (content.image) formData.append('image', content.image);
  if (content.video) formData.append('video', content.video);

  try {
    const response = await apiClient.post<AnalysisResult>('/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error analyzing content:', error);
    throw error;
  }
};

export const runComplianceCheck = async (analysisId: string): Promise<ComplianceCheckResult> => {
  try {
    const response = await apiClient.post<ComplianceCheckResult>(`/compliance-check/${analysisId}`);
    return response.data;
  } catch (error) {
    console.error('Error running compliance check:', error);
    throw error;
  }
};

export const generateReport = async (analysisId: string): Promise<Blob> => {
  try {
    const response = await apiClient.get(`/report/${analysisId}`, {
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    console.error('Error generating report:', error);
    throw error;
  }
};

export const getAnalysisHistory = async (): Promise<AnalysisResult[]> => {
  try {
    const response = await apiClient.get<AnalysisResult[]>('/history');
    return response.data;
  } catch (error) {
    console.error('Error fetching history:', error);
    throw error;
  }
};

export const getAnalysisById = async (id: string): Promise<AnalysisResult> => {
  try {
    const response = await apiClient.get<AnalysisResult>(`/analysis/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching analysis:', error);
    throw error;
  }
};

export default apiClient;
