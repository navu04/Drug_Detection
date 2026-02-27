import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  Button,
  TextField,
  InputAdornment,
} from '@mui/material';
import { Search, Download } from '@mui/icons-material';

export const History: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const mockHistory = [
    {
      id: 'ANA-2024-001',
      date: '2024-02-27',
      claim: 'Topical cream for skin treatment',
      textScore: 12,
      imageScore: 8,
      finalScore: 15,
      status: 'Compliant',
    },
    {
      id: 'ANA-2024-002',
      date: '2024-02-27',
      claim: 'Herbal supplement for pain relief',
      textScore: 45,
      imageScore: 52,
      finalScore: 48,
      status: 'High Risk',
    },
    {
      id: 'ANA-2024-003',
      date: '2024-02-26',
      claim: 'Prescription medication dosage',
      textScore: 78,
      imageScore: 85,
      finalScore: 82,
      status: 'Critical',
    },
    {
      id: 'ANA-2024-004',
      date: '2024-02-26',
      claim: 'OTC allergy medication',
      textScore: 22,
      imageScore: 18,
      finalScore: 20,
      status: 'Compliant',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, any> = {
      Compliant: { bg: '#ecfdf5', color: '#065f46' },
      'High Risk': { bg: '#fef2f2', color: '#991b1b' },
      Critical: { bg: '#7f1d1d', color: '#fecaca' },
    };
    return colors[status] || { bg: '#f3f4f6', color: '#374151' };
  };

  const filteredHistory = mockHistory.filter((item) =>
    item.claim.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1, fontWeight: 700, color: '#1a1f35' }}>
        Analysis History
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, color: '#666' }}>
        View and manage all previous content analyses
      </Typography>

      <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)', mb: 2 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Search by ID or claim..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: '#999' }} />
                </InputAdornment>
              ),
            }}
            variant="outlined"
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f9fafb',
              },
            }}
          />
        </CardContent>
      </Card>

      <TableContainer component={Card} sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f3f4f6' }}>
              <TableCell sx={{ fontWeight: 600 }}>Analysis ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Claim/Description</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>
                Final Score
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredHistory.map((row) => {
              const statusColor = getStatusColor(row.status);
              return (
                <TableRow
                  key={row.id}
                  sx={{
                    '&:hover': { backgroundColor: '#f9fafb' },
                    borderBottom: '1px solid #e5e7eb',
                  }}
                >
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '12px', fontWeight: 500 }}>
                    {row.id}
                  </TableCell>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.claim}</TableCell>
                  <TableCell align="right">
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {row.finalScore}%
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.status}
                      size="small"
                      sx={{
                        backgroundColor: statusColor.bg,
                        color: statusColor.color,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button size="small" startIcon={<Download />} sx={{ color: '#0d47a1' }}>
                      Report
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {filteredHistory.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 5 }}>
          <Typography variant="body2" sx={{ color: '#999' }}>
            No analyses found
          </Typography>
        </Box>
      )}
    </Box>
  );
};
