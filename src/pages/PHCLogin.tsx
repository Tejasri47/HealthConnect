import { useState } from 'react';
import { Box, Container, Paper, TextField, Button, Typography, Link, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

const PHCLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in production, this would call your authentication API
    navigate('/phc-dashboard');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 50%, #4caf50 100%)',
        display: 'flex',
        alignItems: 'center',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <LocalHospitalIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
            <Typography variant="h4" gutterBottom>
              PHC Admin Portal
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to manage appointments and view statistics
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            This is the admin login for Primary Health Centers
          </Alert>

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Admin Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
            />
            <Link
              href="#"
              sx={{ display: 'block', textAlign: 'right', mt: 1, mb: 2, fontSize: '0.875rem' }}
            >
              Forgot Password?
            </Link>
            <Button fullWidth variant="contained" size="large" type="submit" sx={{ mt: 2 }}>
              Sign In
            </Button>
          </form>

          <Typography variant="body2" align="center" sx={{ mt: 3 }} color="text.secondary">
            Are you a patient?{' '}
            <Link href="/login" sx={{ fontWeight: 500 }}>
              Patient Login
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default PHCLogin;
