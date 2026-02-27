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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import { VerifiedOutlined, Lock, Download, Share } from '@mui/icons-material';

export const ComplianceVault: React.FC = () => {
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [openDialog, setOpenDialog] = useState(false);

  const vaultRecords = [
    {
      id: 'HASH-2024-001',
      contentType: 'Text',
      timestamp: '2024-02-27 14:32:10',
      hash: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
      blockHash: 'x9y8z7w6v5u4t3s2r1q0p9o8n7m6l5k4',
      status: 'Verified',
      confidence: 0.94,
    },
    {
      id: 'HASH-2024-002',
      contentType: 'Image',
      timestamp: '2024-02-27 13:15:45',
      hash: 'b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7',
      blockHash: 'y8z7w6v5u4t3s2r1q0p9o8n7m6l5k4j3',
      status: 'Verified',
      confidence: 0.87,
    },
    {
      id: 'HASH-2024-003',
      contentType: 'Video',
      timestamp: '2024-02-26 11:22:33',
      hash: 'c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8',
      blockHash: 'z7w6v5u4t3s2r1q0p9o8n7m6l5k4j3i2',
      status: 'Verified',
      confidence: 0.91,
    },
  ];

  const handleViewDetails = (record: any) => {
    setSelectedRecord(record);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedRecord(null);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1, fontWeight: 700, color: '#1a1f35' }}>
        Compliance Vault
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, color: '#666' }}>
        Tamper-proof evidence storage with cryptographic verification
      </Typography>

      <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)', mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, backgroundColor: '#ecfdf5', borderRadius: 1 }}>
            <VerifiedOutlined sx={{ color: '#10b981', fontSize: 28 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#065f46' }}>
                All Records Cryptographically Verified
              </Typography>
              <Typography variant="caption" sx={{ color: '#047857' }}>
                Evidence integrity maintained through SHA256 hashing and blockchain-ready architecture
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <TableContainer component={Card} sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f3f4f6' }}>
              <TableCell sx={{ fontWeight: 600 }}>Record ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Timestamp</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Hash Preview</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Confidence</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vaultRecords.map((record) => (
              <TableRow
                key={record.id}
                sx={{
                  '&:hover': { backgroundColor: '#f9fafb' },
                  borderBottom: '1px solid #e5e7eb',
                }}
              >
                <TableCell sx={{ fontFamily: 'monospace', fontSize: '12px', fontWeight: 500 }}>
                  {record.id}
                </TableCell>
                <TableCell>{record.contentType}</TableCell>
                <TableCell>{record.timestamp}</TableCell>
                <TableCell sx={{ fontFamily: 'monospace', fontSize: '11px' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Lock sx={{ fontSize: 14, color: '#10b981' }} />
                    {record.hash.substring(0, 16)}...
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip label={record.status} size="small" sx={{ backgroundColor: '#dbeafe', color: '#0c4a6e' }} />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {(record.confidence * 100).toFixed(0)}%
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Button
                    size="small"
                    sx={{ color: '#0d47a1' }}
                    onClick={() => handleViewDetails(record)}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Cryptographic Evidence Details</DialogTitle>
        <DialogContent>
          {selectedRecord && (
            <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 600 }}>
                  Record ID
                </Typography>
                <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '12px' }}>
                  {selectedRecord.id}
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 600 }}>
                  SHA256 Hash
                </Typography>
                <TextField
                  fullWidth
                  value={selectedRecord.hash}
                  multiline
                  rows={3}
                  InputProps={{ readOnly: true }}
                  variant="outlined"
                  size="small"
                  sx={{ fontFamily: 'monospace', fontSize: '11px' }}
                />
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 600 }}>
                  Block Hash (Chain Proof)
                </Typography>
                <TextField
                  fullWidth
                  value={selectedRecord.blockHash}
                  multiline
                  rows={3}
                  InputProps={{ readOnly: true }}
                  variant="outlined"
                  size="small"
                  sx={{ fontFamily: 'monospace', fontSize: '11px' }}
                />
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: '#6b7280', fontWeight: 600 }}>
                  Timestamp (UTC)
                </Typography>
                <Typography variant="body2">
                  {selectedRecord.timestamp}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => alert('Link copied to clipboard!')}>
            <Share sx={{ mr: 1 }} /> Share
          </Button>
          <Button onClick={() => alert('Report downloaded!')}>
            <Download sx={{ mr: 1 }} /> Export
          </Button>
          <Button onClick={handleCloseDialog}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
