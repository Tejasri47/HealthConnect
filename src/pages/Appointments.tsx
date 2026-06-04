import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  List,
  ListItem,
  ListItemText,
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import LocationOnIcon from '@mui/icons-material/LocationOn';

interface Appointment {
  id: number;
  phcName: string;
  patientName: string;
  age: number;
  date: string;
  time: string;
  status: 'upcoming' | 'completed';
}

const Appointments = () => {
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [selectedPHC, setSelectedPHC] = useState('');

  const [appointments, setAppointments] = useState<Appointment[]>([
    { id: 1, phcName: 'City Central PHC', patientName: 'John Doe', age: 32, date: '2024-11-15', time: '10:00 AM', status: 'upcoming' },
    { id: 2, phcName: 'Green Valley Health Center', patientName: 'Jane Smith', age: 28, date: '2024-11-18', time: '2:00 PM', status: 'upcoming' },
  ]);

  const nearbyPHCs = [
    { name: 'City Central PHC', distance: '0.5 km', available: true },
    { name: 'Green Valley Health Center', distance: '1.2 km', available: true },
    { name: 'Riverside Medical Center', distance: '2.3 km', available: true },
    { name: 'Downtown Clinic', distance: '3.1 km', available: false },
  ];

  const statsData = [
    { name: 'Mon', appointments: 12 },
    { name: 'Tue', appointments: 19 },
    { name: 'Wed', appointments: 15 },
    { name: 'Thu', appointments: 22 },
    { name: 'Fri', appointments: 18 },
    { name: 'Sat', appointments: 10 },
    { name: 'Sun', appointments: 8 },
  ];

  const handleBookAppointment = () => {
    if (patientName && age && appointmentDate && appointmentTime && selectedPHC) {
      const newAppointment: Appointment = {
        id: Date.now(),
        phcName: selectedPHC,
        patientName,
        age: parseInt(age),
        date: appointmentDate,
        time: appointmentTime,
        status: 'upcoming',
      };
      setAppointments([...appointments, newAppointment]);
      setOpenDialog(false);
      setPatientName('');
      setAge('');
      setAppointmentDate('');
      setAppointmentTime('');
      setSelectedPHC('');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          py: 6,
        }}
      >
        <Container maxWidth="lg">
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/dashboard')}
            sx={{ color: 'white', mb: 2 }}
          >
            Back to Dashboard
          </Button>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h3" gutterBottom>
                Appointments
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.95 }}>
                Book and manage your healthcare appointments
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenDialog(true)}
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                '&:hover': { bgcolor: 'grey.100' },
              }}
            >
              Book Appointment
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)} sx={{ mb: 3 }}>
          <Tab label="My Appointments" />
          <Tab label="Nearby PHCs" />
          <Tab label="Statistics" />
        </Tabs>

        {/* My Appointments Tab */}
        {tabValue === 0 && (
          <Grid container spacing={3}>
            {appointments.length === 0 ? (
              <Grid item xs={12}>
                <Card>
                  <CardContent sx={{ py: 6, textAlign: 'center' }}>
                    <Typography variant="h6" color="text.secondary">
                      No appointments scheduled yet
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() => setOpenDialog(true)}
                      sx={{ mt: 2 }}
                    >
                      Book Your First Appointment
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ) : (
              appointments.map((appointment) => (
                <Grid item xs={12} md={6} key={appointment.id}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                        <Box sx={{ display: 'flex', gap: 2 }}>
                          <LocalHospitalIcon color="primary" sx={{ fontSize: 40 }} />
                          <Box>
                            <Typography variant="h6">{appointment.phcName}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              Patient: {appointment.patientName}, Age: {appointment.age}
                            </Typography>
                          </Box>
                        </Box>
                        <Chip
                          label={appointment.status}
                          color={appointment.status === 'upcoming' ? 'primary' : 'default'}
                          size="small"
                        />
                      </Box>
                      <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                        <Typography variant="body2">
                          📅 {new Date(appointment.date).toLocaleDateString()}
                        </Typography>
                        <Typography variant="body2">
                          🕐 {appointment.time}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            )}
          </Grid>
        )}

        {/* Nearby PHCs Tab */}
        {tabValue === 1 && (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Primary Health Centers Near You
                  </Typography>
                  <List>
                    {nearbyPHCs.map((phc, index) => (
                      <ListItem
                        key={index}
                        sx={{
                          bgcolor: 'grey.50',
                          mb: 1,
                          borderRadius: 1,
                          border: '1px solid',
                          borderColor: 'grey.200',
                        }}
                      >
                        <LocalHospitalIcon color="primary" sx={{ mr: 2 }} />
                        <ListItemText
                          primary={phc.name}
                          secondary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <LocationOnIcon sx={{ fontSize: 16 }} />
                              {phc.distance}
                            </Box>
                          }
                        />
                        <Chip
                          label={phc.available ? 'Available' : 'Busy'}
                          color={phc.available ? 'success' : 'default'}
                          size="small"
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Statistics Tab */}
        {tabValue === 2 && (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Weekly Appointments Statistics
                  </Typography>
                  <Box sx={{ width: '100%', height: 400 }}>
                    <ResponsiveContainer>
                      <BarChart data={statsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="appointments" fill="#1976d2" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card>
                <CardContent>
                  <Typography variant="h4" color="primary.main">104</Typography>
                  <Typography variant="body2" color="text.secondary">Total Appointments This Month</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card>
                <CardContent>
                  <Typography variant="h4" color="secondary.main">87</Typography>
                  <Typography variant="body2" color="text.secondary">Completed Appointments</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card>
                <CardContent>
                  <Typography variant="h4" sx={{ color: '#ff9800' }}>17</Typography>
                  <Typography variant="body2" color="text.secondary">Upcoming Appointments</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </Container>

      {/* Book Appointment Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Book Appointment</DialogTitle>
        <DialogContent>
          <TextField
            select
            margin="dense"
            label="Select PHC"
            fullWidth
            value={selectedPHC}
            onChange={(e) => setSelectedPHC(e.target.value)}
            SelectProps={{ native: true }}
            sx={{ mb: 2 }}
          >
            <option value="">Choose a PHC</option>
            {nearbyPHCs.filter(phc => phc.available).map((phc, index) => (
              <option key={index} value={phc.name}>{phc.name} - {phc.distance}</option>
            ))}
          </TextField>
          <TextField
            autoFocus
            margin="dense"
            label="Patient Name"
            fullWidth
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Age"
            type="number"
            fullWidth
            value={age}
            onChange={(e) => setAge(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Date"
            type="date"
            fullWidth
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Time"
            type="time"
            fullWidth
            value={appointmentTime}
            onChange={(e) => setAppointmentTime(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleBookAppointment} variant="contained" color="primary">
            Book Appointment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Appointments;
