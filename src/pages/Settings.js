import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Switch,
  FormControlLabel,
  TextField,
  Button,
  Divider,
  Alert,
} from '@mui/material';

const Settings = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    lowBalanceAlert: true,
    usageAlert: true,
    lowBalanceThreshold: '10',
    usageThreshold: '5',
    email: 'user@example.com',
    phone: '+1234567890',
  });

  const [saveStatus, setSaveStatus] = useState('');

  const handleChange = (name) => (event) => {
    setSettings({
      ...settings,
      [name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value,
    });
  };

  const handleSave = () => {
    // Here we would normally save to backend
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(''), 3000);
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Grid container spacing={3}>
        {saveStatus === 'success' && (
          <Grid item xs={12}>
            <Alert severity="success">Settings saved successfully!</Alert>
          </Grid>
        )}

        {/* Notification Settings */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Notification Settings
            </Typography>
            <Box sx={{ mt: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications}
                    onChange={handleChange('notifications')}
                    color="primary"
                  />
                }
                label="Enable Notifications"
              />
              <Box sx={{ ml: 3, mt: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.lowBalanceAlert}
                      onChange={handleChange('lowBalanceAlert')}
                      color="primary"
                      disabled={!settings.notifications}
                    />
                  }
                  label="Low Balance Alerts"
                />
                {settings.lowBalanceAlert && settings.notifications && (
                  <TextField
                    sx={{ ml: 3 }}
                    size="small"
                    label="Threshold ($)"
                    value={settings.lowBalanceThreshold}
                    onChange={handleChange('lowBalanceThreshold')}
                    type="number"
                  />
                )}
              </Box>
              <Box sx={{ ml: 3, mt: 2 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.usageAlert}
                      onChange={handleChange('usageAlert')}
                      color="primary"
                      disabled={!settings.notifications}
                    />
                  }
                  label="High Usage Alerts"
                />
                {settings.usageAlert && settings.notifications && (
                  <TextField
                    sx={{ ml: 3 }}
                    size="small"
                    label="Threshold (kWh)"
                    value={settings.usageThreshold}
                    onChange={handleChange('usageThreshold')}
                    type="number"
                  />
                )}
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Contact Information */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Contact Information
            </Typography>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  value={settings.email}
                  onChange={handleChange('email')}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={settings.phone}
                  onChange={handleChange('phone')}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Device Settings */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Device Settings
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Device ID: SELP-2025-001
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Firmware Version: v2.1.0
            </Typography>
            <Button variant="outlined" color="primary" sx={{ mt: 2 }}>
              Check for Updates
            </Button>
          </Paper>
        </Grid>

        {/* Save Button */}
        <Grid item xs={12}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSave}
              size="large"
            >
              Save Settings
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Settings;