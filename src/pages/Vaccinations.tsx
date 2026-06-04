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
  ListItemIcon,
  Chip,
  IconButton,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import DeleteIcon from '@mui/icons-material/Delete';

interface Vaccination {
  id: number;
  name: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed';
}

const Vaccinations = () => {
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  const [vaccineName, setVaccineName] = useState('');
  const [vaccineDate, setVaccineDate] = useState('');
  const [vaccineTime, setVaccineTime] = useState('');

  const [vaccinations, setVaccinations] = useState<Vaccination[]>([
    { id: 1, name: 'COVID-19 Booster', date: '2024-12-15', time: '10:00 AM', status: 'upcoming' },
    { id: 2, name: 'Influenza Vaccine', date: '2024-11-20', time: '2:00 PM', status: 'upcoming' },
    { id: 3, name: 'Hepatitis B', date: '2024-10-05', time: '11:00 AM', status: 'completed' },
  ]);

  const handleAddVaccination = () => {
    if (vaccineName && vaccineDate && vaccineTime) {
      const newVaccination: Vaccination = {
        id: Date.now(),
        name: vaccineName,
        date: vaccineDate,
        time: vaccineTime,
        status: 'upcoming',
      };
      setVaccinations([...vaccinations, newVaccination]);
      setOpenDialog(false);
      setVaccineName('');
      setVaccineDate('');
      setVaccineTime('');
    }
  };

  const handleDelete = (id: number) => {
    setVaccinations(vaccinations.filter(v => v.id !== id));
  };

  const upcomingVaccinations = vaccinations.filter(v => v.status === 'upcoming');
  const completedVaccinations = vaccinations.filter(v => v.status === 'completed');

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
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
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h3" gutterBottom>
                Vaccination Reminders
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.95 }}>
                Never miss an important vaccination
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenDialog(true)}
              sx={{
                bgcolor: 'white',
                color: 'secondary.main',
                '&:hover': { bgcolor: 'grey.100' },
              }}
            >
              Add Reminder
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Upcoming Vaccinations */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <NotificationsActiveIcon color="secondary" />
                  <Typography variant="h6">Upcoming Vaccinations</Typography>
                  <Chip label={upcomingVaccinations.length} size="small" color="secondary" />
                </Box>
                <List>
                  {upcomingVaccinations.length === 0 ? (
                    <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                      No upcoming vaccinations scheduled
                    </Typography>
                  ) : (
                    upcomingVaccinations.map((vaccination) => (
                      <ListItem
                        key={vaccination.id}
                        sx={{
                          bgcolor: 'secondary.light',
                          mb: 1,
                          borderRadius: 1,
                          color: 'white',
                        }}
                        secondaryAction={
                          <IconButton edge="end" onClick={() => handleDelete(vaccination.id)} sx={{ color: 'white' }}>
                            <DeleteIcon />
                          </IconButton>
                        }
                      >
                        <ListItemIcon>
                          <VaccinesIcon sx={{ color: 'white' }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={vaccination.name}
                          secondary={
                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                              {new Date(vaccination.date).toLocaleDateString()} at {vaccination.time}
                            </Typography>
                          }
                        />
                      </ListItem>
                    ))
                  )}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Completed Vaccinations */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <VaccinesIcon color="primary" />
                  <Typography variant="h6">Completed Vaccinations</Typography>
                  <Chip label={completedVaccinations.length} size="small" color="primary" />
                </Box>
                <List>
                  {completedVaccinations.length === 0 ? (
                    <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                      No completed vaccinations yet
                    </Typography>
                  ) : (
                    completedVaccinations.map((vaccination) => (
                      <ListItem
                        key={vaccination.id}
                        sx={{
                          bgcolor: 'grey.100',
                          mb: 1,
                          borderRadius: 1,
                        }}
                        secondaryAction={
                          <IconButton edge="end" onClick={() => handleDelete(vaccination.id)}>
                            <DeleteIcon />
                          </IconButton>
                        }
                      >
                        <ListItemIcon>
                          <VaccinesIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={vaccination.name}
                          secondary={`${new Date(vaccination.date).toLocaleDateString()} at ${vaccination.time}`}
                        />
                      </ListItem>
                    ))
                  )}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Add Vaccination Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Vaccination Reminder</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Vaccine Name"
            fullWidth
            value={vaccineName}
            onChange={(e) => setVaccineName(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Date"
            type="date"
            fullWidth
            value={vaccineDate}
            onChange={(e) => setVaccineDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Time"
            type="time"
            fullWidth
            value={vaccineTime}
            onChange={(e) => setVaccineTime(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleAddVaccination} variant="contained" color="secondary">
            Add Reminder
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Vaccinations;
