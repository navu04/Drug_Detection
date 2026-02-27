import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  LinearProgress,
  Paper,
  TextField,
  Typography,
  Alert,
  Chip,
} from '@mui/material';
import {
  CloudUpload,
  CheckCircle,
  GetApp,
  Videocam,
  Image,
  Security,
  Edit,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import type { AnalysisResult, ContentData, ComplianceCheckResult } from '../types';

const UploadBox = styled(Paper)(({ theme }) => ({
  border: '2px dashed #cbd5e1',
  borderRadius: '12px',
  padding: theme.spacing(4),
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  backgroundColor: '#f8fafc',
  '&:hover': {
    borderColor: '#0d47a1',
    backgroundColor: '#eff6ff',
  },
  '&.drag-over': {
    borderColor: '#0d47a1',
    backgroundColor: '#dbeafe',
  },
}));

const RiskBadge = styled(Box)<{ risk: string }>(({ risk }) => {
  const riskColors: Record<string, any> = {
    'Low Risk': { bg: '#ecfdf5', color: '#065f46', border: '#a7f3d0' },
    'Moderate Risk': { bg: '#fffbeb', color: '#92400e', border: '#fcd34d' },
    'High Risk': { bg: '#fef2f2', color: '#991b1b', border: '#fecaca' },
    'Critical - Immediate Review Required': { bg: '#7f1d1d', color: '#fecaca', border: '#dc2626' },
  };

  const colorScheme = riskColors[risk] || riskColors['Low Risk'];

  return {
    backgroundColor: colorScheme.bg,
    color: colorScheme.color,
    border: `1px solid ${colorScheme.border}`,
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: 600,
    display: 'inline-block',
  };
});

const ScoreBar = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2),
}));

export const NewAnalysis: React.FC = () => {
  const [content, setContent] = useState<ContentData>({});
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent({ ...content, text: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const preview = URL.createObjectURL(file);
      setContent({ ...content, image: file, imagePreview: preview });
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const preview = URL.createObjectURL(file);
      setContent({ ...content, video: file, videoPreview: preview });
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, type: 'image' | 'video') => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if (files[0]) {
      if (type === 'image') {
        handleImageUpload({ target: { files } } as any);
      } else {
        handleVideoUpload({ target: { files } } as any);
      }
    }
  };

  const handleAnalyze = async () => {
    if (!content.text && !content.image && !content.video) {
      setError('Please provide at least one form of content');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const mockResponse: AnalysisResult = {
        id: `analysis-${Date.now()}`,
        claim: content.text || 'Image/Video Analysis',
        textScore: content.text ? Math.random() * 100 : 0,
        imageScore: content.image ? Math.random() * 100 : 0,
        metadataRisk: Math.random() * 30,
        finalScore: Math.random() * 100,
        riskLevel: Math.random() > 0.7 ? 'Critical - Immediate Review Required' : 'High Risk',
        timestamp: new Date().toISOString(),
        hash: `hash_${Math.random().toString(36).substr(2, 9)}`,
        confidence: 0.85 + Math.random() * 0.15,
        requiresHumanReview: true,
      };

      setAnalysis(mockResponse);
    } catch (err) {
      setError('Failed to analyze content. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleComplianceCheck = async () => {
    if (!analysis?.id) return;

    try {
      const mockCompliance: ComplianceCheckResult = {
        fdaCompliant: true,
        secureTransfer: true,
        issues: [],
      };
      console.log('Compliance check result:', mockCompliance);
    } catch (err) {
      console.error('Compliance check error:', err);
    }
  };

  const handleGenerateReport = async () => {
    if (!analysis?.id) return;

    try {
      alert('Report generated successfully! This would trigger a PDF download.');
    } catch (err) {
      console.error('Report generation error:', err);
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return '#dc2626';
    if (score >= 60) return '#f59e0b';
    if (score >= 40) return '#eab308';
    return '#10b981';
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1, fontWeight: 700, color: '#1a1f35' }}>
        New Analysis
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, color: '#666' }}>
        Submit content for regulatory compliance monitoring and AI-assisted risk assessment.
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box>
          <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                <Edit sx={{ fontSize: 20, color: '#0d47a1' }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1f35' }}>
                  Claim or Description
                </Typography>
              </Box>

              <TextField
                fullWidth
                multiline
                rows={6}
                placeholder="Enter the medical claim, drug indications, or detailed product description for compliance review..."
                value={content.text || ''}
                onChange={handleTextChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#f9fafb',
                    '&:hover fieldset': {
                      borderColor: '#0d47a1',
                    },
                  },
                }}
              />
              <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#999' }}>
                Max 5,000 characters recommended
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
        <Box>
          <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                <Image sx={{ fontSize: 20 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                  Marketing Asset / Image
                </Typography>
              </Box>

              <UploadBox
                onDragOver={(e) => handleDragOver(e)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, 'image')}
              >
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
                <label htmlFor="image-upload" style={{ cursor: 'pointer', display: 'block' }}>
                  <CloudUpload sx={{ fontSize: 48, color: '#0d47a1', mb: 1 }} />
                  <Typography variant="body2" sx={{ color: '#374151', fontWeight: 500 }}>
                    Drop your image here
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mt: 0.5 }}>
                    PNG, JPG, or WEBP up to 20MB
                  </Typography>
                </label>
              </UploadBox>

              {content.imagePreview && (
                <Box sx={{ mt: 2, position: 'relative' }}>
                  <img
                    src={content.imagePreview}
                    alt="Preview"
                    style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', maxHeight: 200 }}
                  />
                  <Button
                    size="small"
                    onClick={() => setContent({ ...content, image: undefined, imagePreview: undefined })}
                    sx={{ mt: 1 }}
                  >
                    Remove
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>

        <Box>
          <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                <Videocam sx={{ fontSize: 20 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1f2937' }}>
                  Promotional Video / Reel
                </Typography>
              </Box>

              <UploadBox
                onDragOver={(e) => handleDragOver(e)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, 'video')}
              >
                <input
                  id="video-upload"
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  style={{ display: 'none' }}
                />
                <label htmlFor="video-upload" style={{ cursor: 'pointer', display: 'block' }}>
                  <Videocam sx={{ fontSize: 48, color: '#0d47a1', mb: 1 }} />
                  <Typography variant="body2" sx={{ color: '#374151', fontWeight: 500 }}>
                    Drop your video here
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mt: 0.5 }}>
                    MP4 or MOV up to 100MB
                  </Typography>
                </label>
              </UploadBox>

              {content.videoPreview && (
                <Box sx={{ mt: 2 }}>
                  <video
                    src={content.videoPreview}
                    style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', maxHeight: 200 }}
                  />
                  <Button
                    size="small"
                    onClick={() => setContent({ ...content, video: undefined, videoPreview: undefined })}
                    sx={{ mt: 1 }}
                  >
                    Remove
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>
        </Box>

        <Box>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip
                icon={<Security />}
                label="FDA Compliant Checks"
                variant="outlined"
                sx={{ borderColor: '#0d47a1', color: '#0d47a1' }}
              />
              <Chip
                icon={<CheckCircle />}
                label="Secure Transfer"
                variant="outlined"
                sx={{ borderColor: '#10b981', color: '#10b981' }}
              />
            </Box>

            <Button
              variant="contained"
              size="large"
              onClick={handleAnalyze}
              disabled={loading}
              sx={{
                backgroundColor: '#0d47a1',
                '&:hover': { backgroundColor: '#2563eb' },
                px: 4,
                fontWeight: 600,
              }}
            >
              {loading ? <CircularProgress size={24} sx={{ mr: 1, color: 'white' }} /> : <CheckCircle sx={{ mr: 1 }} />}
              {loading ? 'Analyzing...' : 'Run Compliance Check'}
            </Button>
          </Box>
        </Box>

        {error && (
          <Box>
            <Alert severity="error">{error}</Alert>
          </Box>
        )}

        {analysis && (
          <Box>
            <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Analysis Results
                </Typography>

                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Overall Risk Score
                    </Typography>
                    <RiskBadge risk={analysis.riskLevel}>{analysis.riskLevel}</RiskBadge>
                  </Box>

                  <ScoreBar>
                    <Typography variant="body2" sx={{ fontWeight: 500, minWidth: 100 }}>
                      Final Score
                    </Typography>
                    <Box sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={analysis.finalScore}
                          sx={{
                            flexGrow: 1,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: '#e5e7eb',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: getRiskColor(analysis.finalScore),
                              borderRadius: 4,
                            },
                          }}
                        />
                        <Typography variant="caption" sx={{ fontWeight: 600, minWidth: 40 }}>
                          {analysis.finalScore.toFixed(1)}%
                        </Typography>
                      </Box>
                    </Box>
                  </ScoreBar>

                  <Box sx={{ backgroundColor: '#f0fdf4', border: '1px solid #86efac', borderRadius: 1, p: 2, mb: 2 }}>
                    <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', color: '#065f46', fontWeight: 500, gap: 1 }}>
                      <CheckCircle sx={{ fontSize: 16 }} />
                      AI Flagged – Requires Human Review
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>
                        Analysis ID
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600, fontFamily: 'monospace' }}>
                        {analysis.id}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>
                        Timestamp
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {new Date(analysis.timestamp).toLocaleString()}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#6b7280', display: 'block' }}>
                        Hash
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '11px' }}>
                        {analysis.hash?.substring(0, 16)}...
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        )}
      </Box>

      {analysis && (
        <Box sx={{ position: 'fixed', bottom: 20, right: 20, display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            onClick={handleComplianceCheck}
            sx={{ borderColor: '#3b82f6', color: '#3b82f6' }}
          >
            Compliance Check
          </Button>
          <Button
            variant="contained"
            onClick={handleGenerateReport}
            sx={{ backgroundColor: '#3b82f6' }}
            endIcon={<GetApp />}
          >
            Generate Report
          </Button>
        </Box>
      )}
    </Box>
  );
};
