import React from 'react';
import { Box, Card, CardContent, Typography, Chip } from '@mui/material';
import { TrendingUp, Flag, CheckCircle, WarningOutlined } from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Analyses', value: '2,847', icon: <TrendingUp />, color: '#0d47a1', bgColor: '#e3f2fd' },
    { label: 'Flagged Content', value: '342', icon: <Flag />, color: '#ef4444', bgColor: '#ffebee' },
    { label: 'Compliant', value: '2,505', icon: <CheckCircle />, color: '#10b981', bgColor: '#f1f5f2' },
    { label: 'Pending Review', value: '89', icon: <WarningOutlined />, color: '#f59e0b', bgColor: '#fffbf0' },
  ];

  const trendData = [
    { day: 'Mon', analyses: 240 },
    { day: 'Tue', analyses: 380 },
    { day: 'Wed', analyses: 320 },
    { day: 'Thu', analyses: 420 },
    { day: 'Fri', analyses: 510 },
    { day: 'Sat', analyses: 380 },
    { day: 'Sun', analyses: 290 },
  ];

  const riskData = [
    { name: 'Critical', value: 8, color: '#ef4444' },
    { name: 'High', value: 25, color: '#f59e0b' },
    { name: 'Medium', value: 42, color: '#eab308' },
    { name: 'Low', value: 25, color: '#10b981' },
  ];

  const accuracyData = [
    { model: 'Text Detection', accuracy: 94 },
    { model: 'Image Detection', accuracy: 87 },
    { model: 'Video Detection', accuracy: 91 },
    { model: 'Combined Model', accuracy: 89 },
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1, fontWeight: 700, color: '#1a1f35' }}>
        Dashboard
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, color: '#666' }}>
        Real-time monitoring of drug content detection system
      </Typography>

      {/* Stats Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        {stats.map((stat, index) => (
          <Card
            key={index}
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #f0f2f5',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    bgcolor: stat.bgColor,
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: stat.color,
                  }}
                >
                  {stat.icon}
                </Box>
                <Chip label="Today" size="small" variant="outlined" sx={{ fontSize: '11px' }} />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, color: '#1a1f35' }}>
                {stat.value}
              </Typography>
              <Typography variant="body2" sx={{ color: '#999', fontWeight: 500 }}>
                {stat.label}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Charts Row 1 - Trends and Risk Distribution */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 3, mb: 3 }}>
        {/* Analysis Trend Chart */}
        <Card
          sx={{
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            border: '1px solid #f0f2f5',
          }}
        >
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#1a1f35' }}>
              Analysis Trend (Last 7 Days)
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
                <XAxis dataKey="day" stroke="#999" style={{ fontSize: '12px' }} />
                <YAxis stroke="#999" style={{ fontSize: '12px' }} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #f0f2f5', borderRadius: '8px' }} />
                <Line
                  type="monotone"
                  dataKey="analyses"
                  stroke="#0d47a1"
                  strokeWidth={3}
                  dot={{ fill: '#0d47a1', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Risk Distribution Pie Chart */}
        <Card
          sx={{
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            border: '1px solid #f0f2f5',
          }}
        >
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#1a1f35' }}>
              Risk Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={riskData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Model Accuracy Chart */}
      <Card
        sx={{
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          border: '1px solid #f0f2f5',
        }}
      >
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#1a1f35' }}>
            Detection Model Performance
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
              <XAxis dataKey="model" stroke="#999" style={{ fontSize: '12px' }} />
              <YAxis stroke="#999" style={{ fontSize: '12px' }} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #f0f2f5', borderRadius: '8px' }} />
              <Bar
                dataKey="accuracy"
                fill="#0d47a1"
                radius={[8, 8, 0, 0]}
                label={{ position: 'top', fill: '#0d47a1', fontWeight: 600 }}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Box>
  );
};
