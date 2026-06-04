import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import theme from "./theme";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import HealthTips from "./pages/HealthTips";
import Vaccinations from "./pages/Vaccinations";
import Appointments from "./pages/Appointments";
import PHCLogin from "./pages/PHCLogin";
import PHCDashboard from "./pages/PHCDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/health-tips" element={<HealthTips />} />
          <Route path="/vaccinations" element={<Vaccinations />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/phc-login" element={<PHCLogin />} />
          <Route path="/phc-dashboard" element={<PHCDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
