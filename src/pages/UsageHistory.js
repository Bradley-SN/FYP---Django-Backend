import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register chart.js components
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend);

const UsageHistory = () => {
  const [timeRange, setTimeRange] = useState('week');

  const usageData = {
    week: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      values: [4.2, 3.8, 5.1, 3.9, 4.5, 3.2, 4.8],
    },
    month: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      values: [28.5, 31.2, 25.8, 29.4],
    },
  };

  const detailedUsage = [
    { id: 1, date: '2025-10-31', usage: 4.8, cost: 2.4, peak: '2.1 kW' },
    { id: 2, date: '2025-10-30', usage: 3.2, cost: 1.6, peak: '1.8 kW' },
    { id: 3, date: '2025-10-29', usage: 4.5, cost: 2.25, peak: '2.3 kW' },
  ];

  const chartData = {
    labels: usageData[timeRange].labels,
    datasets: [
      {
        label: 'Energy Usage (kWh)',
        data: usageData[timeRange].values,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.3,
        fill: true,
      },
    ],
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Grid container spacing={3}>
        {/* Chart Section */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <Typography variant="h6">Energy Usage Over Time</Typography>
              <FormControl sx={{ minWidth: 120 }}>
                <InputLabel>Time Range</InputLabel>
                <Select
                  value={timeRange}
                  label="Time Range"
                  onChange={(e) => setTimeRange(e.target.value)}
                >
                  <MenuItem value="week">Week</MenuItem>
                  <MenuItem value="month">Month</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ height: 400 }}>
              <Line
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { position: 'top' },
                    title: { display: true, text: 'Energy Usage Trends' },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      title: { display: true, text: 'kWh' },
                    },
                  },
                }}
              />
            </Box>
          </Paper>
        </Grid>

        {/* Table Section */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Detailed Usage History
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Usage (kWh)</TableCell>
                    <TableCell>Cost ($)</TableCell>
                    <TableCell>Peak Usage</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {detailedUsage.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>{row.date}</TableCell>
                      <TableCell>{row.usage.toFixed(1)}</TableCell>
                      <TableCell>${row.cost.toFixed(2)}</TableCell>
                      <TableCell>{row.peak}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default UsageHistory;
