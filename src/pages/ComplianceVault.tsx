import React from 'react';
import { Box, Card, CardContent, Typography, Chip, Button } from '@mui/material';
import { Lock, Shield, LibraryBooks, Download, CheckCircle, Schedule } from '@mui/icons-material';

export const ComplianceVault: React.FC = () => {
  const vaultItems = [
    {
      id: '1',
      title: 'Q4 2025 Compliance Report',
      date: '2025-12-15',
      status: 'Verified',
      hash: 'a1b2c3d4e5f6g7h8i9j0...',
      access: ['Admin', 'Auditor'],
    },
    {
      id: '2',
      title: 'FDA Certification Document',
      date: '2025-11-20',
      status: 'In Review',
      hash: 'k1l2m3n4o5p6q7r8s9t0...',
      access: ['Admin'],
    },
    {
      id: '3',
      title: 'Detection Model Validation',
      date: '2025-10-10',
      status: 'Verified',
      hash: 'u1v2w3x4y5z6a7b8c9d0...',
      access: ['Admin', 'Engineer', 'Auditor'],
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 700, color: '#1a1f35' }}>
          Compliance Vault
        </Typography>
        <Typography variant="body2" sx={{ color: '#666' }}>
          Secure blockchain-verified storage for compliance documents and audit trails
        </Typography>
      </Box>

      {/* Vault Info Cards */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <Box sx={{ flex: { xs: '1 0 100%', sm: '1 0 calc(50% - 8px)', md: '1 0 calc(25% - 6px)' } }}>
          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #f0f2f5',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                <Lock sx={{ color: '#0d47a1' }} />
                <Typography variant="body2" sx={{ color: '#666', fontWeight: 500 }}>
                  Documents Stored
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1f35' }}>
                345
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: { xs: '1 0 100%', sm: '1 0 calc(50% - 8px)', md: '1 0 calc(25% - 6px)' } }}>
          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #f0f2f5',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                <Shield sx={{ color: '#10b981' }} />
                <Typography variant="body2" sx={{ color: '#666', fontWeight: 500 }}>
                  Verified
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1f35' }}>
                342
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: { xs: '1 0 100%', sm: '1 0 calc(50% - 8px)', md: '1 0 calc(25% - 6px)' } }}>
          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #f0f2f5',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                <Schedule sx={{ color: '#f59e0b' }} />
                <Typography variant="body2" sx={{ color: '#666', fontWeight: 500 }}>
                  In Review
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1f35' }}>
                3
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: { xs: '1 0 100%', sm: '1 0 calc(50% - 8px)', md: '1 0 calc(25% - 6px)' } }}>
          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #f0f2f5',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                <LibraryBooks sx={{ color: '#7c3aed' }} />
                <Typography variant="body2" sx={{ color: '#666', fontWeight: 500 }}>
                  Total Size
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1f35' }}>
                2.4 GB
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Vault Items */}
      <Box>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: '#1a1f35' }}>
          Recent Documents
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {vaultItems.map((item) => (
            <Card
              key={item.id}
              sx={{
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                border: '1px solid #f0f2f5',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                },
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1f35', mb: 0.5 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#999' }}>
                      Uploaded: {new Date(item.date).toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Chip
                    icon={item.status === 'Verified' ? <CheckCircle /> : <Schedule />}
                    label={item.status}
                    color={item.status === 'Verified' ? 'success' : 'warning'}
                    variant="outlined"
                    size="small"
                  />
                </Box>

                <Box sx={{ mb: 2, p: 1.5, bgcolor: '#f5f7fa', borderRadius: '8px', fontFamily: 'monospace', fontSize: '12px', color: '#666', wordBreak: 'break-all' }}>
                  {item.hash}
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {item.access.map((user) => (
                      <Chip
                        key={user}
                        label={user}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '11px' }}
                      />
                    ))}
                  </Box>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Download sx={{ fontSize: 16 }} />}
                    sx={{ fontSize: '12px' }}
                  >
                    Verify & Download
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
