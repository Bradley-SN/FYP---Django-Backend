import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  IconButton,
} from '@mui/material';
import {
  AttachMoney as MoneyIcon,
  Receipt as ReceiptIcon,
  AccountBalance as BankIcon,
  CreditCard as CardIcon,
  Close as CloseIcon,
} from '@mui/icons-material';

const PaymentDialog = ({ open, onClose }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [amount, setAmount] = useState('');

  const handleSave = () => {
    // Handle payment processing here
    onClose();
  };

  const paymentMethods = [
    { value: 'card', label: 'Credit/Debit Card', icon: <CardIcon /> },
    { value: 'bank', label: 'Bank Transfer', icon: <BankIcon /> },
    { value: 'mobile', label: 'Mobile Money', icon: <MoneyIcon /> },
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h6">Add Credit</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography variant="subtitle2" gutterBottom>
              Select Payment Method
            </Typography>
            <TextField
              select
              fullWidth
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              {paymentMethods.map((method) => (
                <MenuItem key={method.value} value={method.value}>
                  <Box display="flex" alignItems="center" gap={1}>
                    {method.icon}
                    <Typography>{method.label}</Typography>
                  </Box>
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" gutterBottom>
              Amount
            </Typography>
            <TextField
              fullWidth
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              InputProps={{
                startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>,
              }}
              placeholder="Enter amount"
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          color="primary"
          disabled={!amount}
          onClick={onClose}
        >
          Proceed to Payment
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const Payments = () => {
  const [openPayment, setOpenPayment] = useState(false);

  // Hardcoded payment history data
  const paymentHistory = [
    {
      id: '1',
      date: '2025-10-30',
      amount: 20.00,
      method: 'Credit Card',
      status: 'success',
      reference: 'PAY-1234567',
    },
    {
      id: 2,
      date: '2025-10-25',
      amount: 15.00,
      method: 'Mobile Money',
      status: 'Successful',
    },
    {
      id: 3,
      date: '2025-10-20',
      amount: 25.00,
      method: 'Bank Transfer',
      status: 'Successful',
    },
  ];

  // Payment dialog handlers are now handled through the PaymentDialog component

  return (
    <Box>
      {/* Balance Card */}
      <Paper 
        sx={{ 
          p: 3, 
          mb: 3, 
          background: 'linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)',
          color: 'white',
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ opacity: 0.9 }}>
              Available Credit
            </Typography>
            <Typography variant="h3" gutterBottom>
              $45.20
            </Typography>
            <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
              Estimated 5 days remaining at current usage
            </Typography>
          </Grid>
          <Grid item xs={12} md={6} sx={{ textAlign: { md: 'right' } }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => setOpenPayment(true)}
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.9)',
                },
              }}
              startIcon={<MoneyIcon />}
            >
              Add Credit
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Payment History */}
      <Paper sx={{ p: 3 }}>
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Payment History</Typography>
          <Button startIcon={<ReceiptIcon />}>Export Statement</Button>
        </Box>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Reference</TableCell>
                <TableCell>Method</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paymentHistory.map((payment) => (
                <TableRow key={payment.id} hover>
                  <TableCell>{payment.date}</TableCell>
                  <TableCell>{payment.reference}</TableCell>
                  <TableCell>{payment.method}</TableCell>
                  <TableCell align="right">${payment.amount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Chip
                      label={payment.status === 'success' ? 'Successful' : 'Failed'}
                      color={payment.status === 'success' ? 'success' : 'error'}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <PaymentDialog open={openPayment} onClose={() => setOpenPayment(false)} />
    </Box>
  );
};

export default Payments;