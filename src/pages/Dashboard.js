import React from 'react';
import { Box, Grid, Paper, Typography, Button, IconButton, CircularProgress, Chip } from '@mui/material';
import { Line } from 'react-chartjs-2';
import {
  BatteryChargingFull as BatteryIcon,
  Power as PowerIcon,
  ShowChart as ChartIcon,
  AttachMoney as MoneyIcon,
  Notifications as NotificationIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  // Chart options configuration
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Energy Usage Over Time',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Energy (kWh)',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Time',
        },
      },
    },
  };

  // Current stats data
  const currentStats = [
    {
      title: 'Current Power Draw',
      value: '2.4 kW',
      subtext: '↑ 0.3kW from avg',
      icon: <PowerIcon />,
      color: '#2E7D32',
      trend: 'up'
    },
    {
      title: 'Available Credit',
      value: '$45.20',
      subtext: 'Est. 5 days left',
      icon: <MoneyIcon />,
      color: '#FF9800',
      trend: 'neutral'
    },
    {
      title: 'Battery Status',
      value: '85%',
      subtext: 'Charging',
      icon: <BatteryIcon />,
      color: '#2196F3',
      trend: 'up'
    },
    {
      title: "Today's Usage",
      value: '18.5 kWh',
      subtext: '↓ 12% vs yesterday',
      icon: <ChartIcon />,
      color: '#4CAF50',
      trend: 'down'
    }
  ];

  // Energy consumption data
  const energyData = {
    labels: Array.from({length: 24}, (_, i) => `${i}:00`),
    datasets: [
      {
        label: 'Today',
        data: [0.8, 0.7, 0.6, 0.5, 0.4, 0.5, 1.2, 2.1, 2.5, 2.3, 2.1, 2.4, 2.2, 2.0, 1.8, 1.9, 2.3, 2.6, 2.4, 2.2, 1.8, 1.5, 1.2, 0.9],
        borderColor: '#2E7D32',
        backgroundColor: 'rgba(46, 125, 50, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Yesterday',
        data: [0.9, 0.8, 0.7, 0.6, 0.5, 0.6, 1.0, 1.8, 2.3, 2.1, 2.0, 2.2, 2.1, 1.9, 1.7, 1.8, 2.1, 2.4, 2.2, 2.0, 1.7, 1.4, 1.1, 0.8],
        borderColor: '#90A4AE',
        backgroundColor: 'rgba(144, 164, 174, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ],
  };

  // These stats are already declared above as currentStats

  return (
    <Box>
      {/* Alert Banner */}
      <Paper 
        sx={{ 
          p: 2, 
          mb: 3, 
          backgroundColor: 'rgba(255, 152, 0, 0.1)', 
          border: '1px solid #FF9800',
          display: 'flex',
          alignItems: 'center',
          gap: 2
        }}
      >
        <WarningIcon color="warning" />
        <Typography flex={1}>
          Low credit alert: Your energy credit is below 20%. Please top up soon to avoid service interruption.
        </Typography>
        <Button variant="contained" color="warning" size="small">
          Top Up Now
        </Button>
      </Paper>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {currentStats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Paper
              sx={{
                p: 2,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  boxShadow: '0 4px 20px 0 rgba(0,0,0,0.12)'
                }
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Typography color="text.secondary" variant="subtitle2">
                  {stat.title}
                </Typography>
                <IconButton size="small" sx={{ color: stat.color }}>
                  {stat.icon}
                </IconButton>
              </Box>
              <Typography variant="h4" component="div" sx={{ mb: 1, color: stat.color }}>
                {stat.value}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 'auto' }}>
                {stat.subtext}
              </Typography>
            </Paper>
          </Grid>
        ))}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              bgcolor: '#e8f5e9',
            }}
          >
            <Typography color="textSecondary" gutterBottom>
              Balance
            </Typography>
            <Typography variant="h4" component="div">
              {currentStats.balance}
            </Typography>
            <Typography color="textSecondary">
              Available Credit
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              bgcolor: '#fff3e0',
            }}
          >
            <Typography color="textSecondary" gutterBottom>
              Last Payment
            </Typography>
            <Typography variant="h4" component="div">
              {currentStats.lastPayment}
            </Typography>
            <Typography color="textSecondary">
              2 days ago
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              height: 140,
              bgcolor: '#f3e5f5',
            }}
          >
            <Typography color="textSecondary" gutterBottom>
              Status
            </Typography>
            <Typography variant="h4" component="div">
              {currentStats.status}
            </Typography>
            <Typography color="textSecondary">
              System Status
            </Typography>
          </Paper>
        </Grid>

        {/* Energy Usage Chart */}
      </Grid>

      {/* Main Content Grid */}
      <Grid container spacing={3}>
        {/* Energy Usage Chart */}
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6">Energy Consumption</Typography>
              <Box>
                <Chip 
                  label="Live" 
                  size="small" 
                  color="success"
                  sx={{ mr: 1 }}
                  icon={<CircularProgress size={16} thickness={6} />}
                />
                <Button size="small" variant="outlined">Export Data</Button>
              </Box>
            </Box>
            <Line data={energyData} options={chartOptions} />
          </Paper>
        </Grid>

        {/* Quick Actions & System Status */}
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Quick Actions
            </Typography>
            
            {/* Quick Action Buttons */}
            <Grid container spacing={2} sx={{ mb: 4 }}>
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  startIcon={<MoneyIcon />}
                >
                  Add Credit
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  color="primary"
                  fullWidth
                  startIcon={<PowerIcon />}
                >
                  Power Settings
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  color="primary"
                  fullWidth
                  startIcon={<NotificationIcon />}
                >
                  Set Alerts
                </Button>
              </Grid>
            </Grid>

            {/* System Status */}
            <Typography variant="h6" gutterBottom>
              System Status
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Paper sx={{ p: 2, bgcolor: 'background.default' }}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Device Status
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'success.main', mt: 1 }}>
                      <CircularProgress size={12} thickness={8} />
                      <Typography variant="body2">Online</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Last Update
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      2 mins ago
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Signal Strength
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Excellent
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Firmware
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      v2.1.0
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;