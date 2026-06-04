import { Box, Container, Typography, Grid, Card, CardContent, Chip, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import LocalDrinkIcon from '@mui/icons-material/LocalDrink';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import AirIcon from '@mui/icons-material/Air';
import BedtimeIcon from '@mui/icons-material/Bedtime';

const HealthTips = () => {
  const navigate = useNavigate();

  const tips = [
    {
      icon: <LocalDrinkIcon sx={{ fontSize: 40 }} />,
      title: 'Stay Hydrated',
      description: 'Drink at least 8-10 glasses of water daily, especially during hot weather. Proper hydration helps maintain body temperature and supports overall health.',
      category: 'Hydration',
      color: '#2196f3',
    },
    {
      icon: <WbSunnyIcon sx={{ fontSize: 40 }} />,
      title: 'Sun Protection',
      description: 'Apply sunscreen with SPF 30+ before going outdoors. Avoid direct sun exposure between 10 AM and 4 PM when UV rays are strongest.',
      category: 'Weather',
      color: '#ff9800',
    },
    {
      icon: <FitnessCenterIcon sx={{ fontSize: 40 }} />,
      title: 'Regular Exercise',
      description: 'Engage in at least 30 minutes of moderate physical activity daily. Walking, yoga, or light aerobics can significantly improve your health.',
      category: 'Fitness',
      color: '#4caf50',
    },
    {
      icon: <RestaurantIcon sx={{ fontSize: 40 }} />,
      title: 'Balanced Diet',
      description: 'Include plenty of fruits, vegetables, and whole grains in your diet. Limit processed foods and maintain regular meal times.',
      category: 'Nutrition',
      color: '#8bc34a',
    },
    {
      icon: <BedtimeIcon sx={{ fontSize: 40 }} />,
      title: 'Quality Sleep',
      description: 'Aim for 7-8 hours of quality sleep each night. Maintain a consistent sleep schedule and create a relaxing bedtime routine.',
      category: 'Sleep',
      color: '#673ab7',
    },
    {
      icon: <AirIcon sx={{ fontSize: 40 }} />,
      title: 'Air Quality Awareness',
      description: 'Check local air quality index. Avoid outdoor activities when pollution levels are high. Use air purifiers indoors if needed.',
      category: 'Environment',
      color: '#00bcd4',
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #ff9800 0%, #ffc107 100%)',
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
          <Typography variant="h3" gutterBottom>
            Health Tips
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.95 }}>
            Personalized health advice based on your location and current climate
          </Typography>
        </Container>
      </Box>

      {/* Current Weather Info */}
      <Container maxWidth="lg" sx={{ mt: -3, mb: 4 }}>
        <Card sx={{ bgcolor: 'white' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <WbSunnyIcon sx={{ fontSize: 48, color: 'warning.main' }} />
            <Box>
              <Typography variant="h6">Current Weather: Sunny, 28°C</Typography>
              <Typography variant="body2" color="text.secondary">
                Location: Your City • Air Quality: Good
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>

      {/* Tips Grid */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {tips.map((tip, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 64,
                        height: 64,
                        borderRadius: 2,
                        bgcolor: `${tip.color}15`,
                        color: tip.color,
                        flexShrink: 0,
                      }}
                    >
                      {tip.icon}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="h6">{tip.title}</Typography>
                        <Chip label={tip.category} size="small" sx={{ bgcolor: `${tip.color}15`, color: tip.color }} />
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {tip.description}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default HealthTips;
