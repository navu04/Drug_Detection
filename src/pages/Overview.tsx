import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { 
  Shield, 
  ElectricBolt, 
  Memory, 
  Lock, 
  CheckCircle,
} from '@mui/icons-material';

export const Overview: React.FC = () => {
  const features = [
    {
      icon: <Memory sx={{ fontSize: 32 }} />,
      title: 'Advanced AI Detection',
      description: 'Multi-modal AI models trained on extensive datasets to detect drug-related content with high accuracy.',
      color: '#0d47a1',
      bgColor: '#e3f2fd',
    },
    {
      icon: <Shield sx={{ fontSize: 32 }} />,
      title: 'Regulatory Compliance',
      description: 'Fully compliant with FDA regulations and international content moderation standards.',
      color: '#10b981',
      bgColor: '#f1f5f2',
    },
    {
      icon: <Lock sx={{ fontSize: 32 }} />,
      title: 'Secure & Private',
      description: 'Enterprise-grade encryption with blockchain-verified transaction records for complete data security.',
      color: '#7c3aed',
      bgColor: '#faf5ff',
    },
    {
      icon: <ElectricBolt sx={{ fontSize: 32 }} />,
      title: 'Real-time Processing',
      description: 'Instant analysis with sub-second response times for immediate content verification.',
      color: '#f59e0b',
      bgColor: '#fffbf0',
    },
  ];

  const capabilities = [
    {
      label: 'Text Analysis',
      percentage: 94,
      color: '#0d47a1',
    },
    {
      label: 'Image Detection',
      percentage: 87,
      color: '#ef4444',
    },
    {
      label: 'Video Analysis',
      percentage: 91,
      color: '#10b981',
    },
    {
      label: 'Metadata Scanning',
      percentage: 89,
      color: '#f59e0b',
    },
  ];

  const benefits = [
    'Automated drug content detection and flagging',
    'Real-time threat identification and alerting',
    'Blockchain-verified audit trails',
    'FDA regulatory compliance verification',
    'Multi-channel content analysis (text, image, video)',
    'Custom threshold configuration per organization',
    'Detailed reporting and analytics',
    'Fast integration with existing systems',
  ];

  return (
    <Box>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 700, color: '#1a1f35' }}>
          DrugDetector Overview
        </Typography>
        <Typography variant="body1" sx={{ color: '#666', fontSize: '16px', lineHeight: 1.6 }}>
          A cutting-edge AI-powered platform designed to detect, analyze, and prevent drug-related content distribution. Built for regulatory compliance and enhanced security.
        </Typography>
      </Box>

      {/* Key Features Grid */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2.5, fontWeight: 700, color: '#1a1f35' }}>
          Key Features
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr', lg: '1fr 1fr 1fr 1fr' }, gap: 3 }}>
          {features.map((feature, index) => (
            <Card
              key={index}
              sx={{
                height: '100%',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                border: '1px solid #f0f2f5',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    bgcolor: feature.bgColor,
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: feature.color,
                    mb: 2,
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#1a1f35' }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Detection Capabilities */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2.5, fontWeight: 700, color: '#1a1f35' }}>
          Detection Capabilities
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 2 }}>
          {capabilities.map((capability, index) => (
            <Card
              key={index}
              sx={{
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                border: '1px solid #f0f2f5',
                overflow: 'hidden',
              }}
            >
              <CardContent>
                <Typography variant="body2" sx={{ color: '#666', mb: 1.5, fontWeight: 500 }}>
                  {capability.label}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Box sx={{ flex: 1, height: 6, bgcolor: '#f0f2f5', borderRadius: '3px', overflow: 'hidden' }}>
                    <Box
                      sx={{
                        height: '100%',
                        width: `${capability.percentage}%`,
                        bgcolor: capability.color,
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: capability.color, minWidth: '40px' }}>
                    {capability.percentage}%
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Benefits Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2.5, fontWeight: 700, color: '#1a1f35' }}>
          Platform Benefits
        </Typography>
        <Card
          sx={{
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            border: '1px solid #f0f2f5',
          }}
        >
          <CardContent>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              {benefits.map((benefit, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                  <CheckCircle
                    sx={{
                      color: '#10b981',
                      fontSize: 20,
                      flexShrink: 0,
                      mt: 0.5,
                    }}
                  />
                  <Typography variant="body2" sx={{ color: '#1a1f35', fontWeight: 500 }}>
                    {benefit}
                  </Typography>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Technology Stack */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2.5, fontWeight: 700, color: '#1a1f35' }}>
          Technology Stack
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 2 }}>
          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #f0f2f5',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Memory sx={{ color: '#0d47a1' }} />
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1a1f35' }}>
                  ML/AI
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
                TensorFlow, PyTorch, YOLO for advanced computer vision
              </Typography>
            </CardContent>
          </Card>

          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #f0f2f5',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Lock sx={{ color: '#7c3aed' }} />
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1a1f35' }}>
                  Security
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
                Blockchain verification, AES-256 encryption, HIPAA compliant
              </Typography>
            </CardContent>
          </Card>

          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #f0f2f5',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <ElectricBolt sx={{ color: '#f59e0b' }} />
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1a1f35' }}>
                  Performance
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: '#666', display: 'block' }}>
                Cloud-based, &lt;1 second response time, 99.9% uptime SLA
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* System Status */}
      <Card
        sx={{
          background: 'linear-gradient(135deg, #e3f2fd 0%, #f1f5f2 100%)',
          border: '1px solid #d0d7ec',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <CheckCircle sx={{ color: '#10b981', fontSize: 28 }} />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1f35' }}>
                System Status: Operational
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                All detection models are running optimally with 99.9% uptime
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 2 }}>
            <Box>
              <Typography variant="caption" sx={{ color: '#666', display: 'block', mb: 0.5 }}>
                API Response Time
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#0d47a1' }}>
                247ms avg
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: '#666', display: 'block', mb: 0.5 }}>
                Active Models
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#0d47a1' }}>
                12 models
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: '#666', display: 'block', mb: 0.5 }}>
                Data Processed Today
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#0d47a1' }}>
                2,847 items
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: '#666', display: 'block', mb: 0.5 }}>
                System Health
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#10b981' }}>
                Excellent
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
