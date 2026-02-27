export interface AnalysisResult {
  id?: string;
  claim: string;
  textScore: number;
  imageScore: number;
  metadataRisk: number;
  finalScore: number;
  riskLevel: 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Critical - Immediate Review Required';
  timestamp: string;
  hash?: string;
  confidence: number;
  requiresHumanReview: boolean;
}

export interface ContentData {
  text?: string;
  image?: File;
  video?: File;
  imagePreview?: string;
  videoPreview?: string;
}

export interface ComplianceCheckResult {
  fdaCompliant: boolean;
  secureTransfer: boolean;
  issues: string[];
}

export interface ReportData {
  analysis: AnalysisResult;
  contentSnapshot: string;
  hash: string;
  chainProof: string;
  metadata: Record<string, any>;
}
