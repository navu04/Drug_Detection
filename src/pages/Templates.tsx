import React from 'react';
import { Box, Card, CardContent, Typography, Button, CardActions } from '@mui/material';
import { ContentCopy, OpenInNew } from '@mui/icons-material';

export const Templates: React.FC = () => {
  const templates = [
    {
      id: 1,
      name: 'Drug Sale Intent Detection',
      description: 'Template for detecting text indicating intent to sell controlled substances',
      category: 'Text Analysis',
    },
    {
      id: 2,
      name: 'Pill Identification',
      description: 'Template for detecting and classifying pharmaceutical pills and tablets',
      category: 'Image Analysis',
    },
    {
      id: 3,
      name: 'Social Media Promotion',
      description: 'Template for detecting drug promotion on social platforms',
      category: 'Multi-Modal',
    },
    {
      id: 4,
      name: 'Packaging Analysis',
      description: 'Template for analyzing suspicious drug packaging and labeling',
      category: 'Image Analysis',
    },
    {
      id: 5,
      name: 'Slang & Coded Language',
      description: 'Template for detecting covert drug-related terminology and codes',
      category: 'Text Analysis',
    },
    {
      id: 6,
      name: 'Video Content Screening',
      description: 'Template for comprehensive video analysis across multiple risk factors',
      category: 'Video Analysis',
    },
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1, fontWeight: 700, color: '#1a1f35' }}>
        Analysis Templates
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, color: '#666' }}>
        Pre-configured templates for common detection scenarios
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        {templates.map((template) => (
          <Box key={template.id}>
            <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)', height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {template.name}
                  </Typography>
                  <Box
                    sx={{
                      backgroundColor: '#e0e7ff',
                      color: '#4f46e5',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: 600,
                    }}
                  >
                    {template.category}
                  </Box>
                </Box>
                <Typography variant="body2" sx={{ color: '#999' }}>
                  {template.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'space-between', pt: 0 }}>
                <Button size="small" startIcon={<ContentCopy />} sx={{ color: '#999' }}>
                  Duplicate
                </Button>
                <Button size="small" startIcon={<OpenInNew />} sx={{ color: '#0d47a1' }}>
                  Use Template
                </Button>
              </CardActions>
            </Card>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
