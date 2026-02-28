import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { Layout } from './components/Layout';
import { Overview } from './pages/Overview';
import { Dashboard } from './pages/Dashboard';
import { NewAnalysis } from './pages/NewAnalysis';
import { History } from './pages/History';
import { ComplianceVault } from './pages/ComplianceVault';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#0d47a1',
      light: '#42a5f5',
      dark: '#0d47a1',
    },
    secondary: {
      main: '#10b981',
    },
    background: {
      default: '#f8f9fc',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analysis" element={<NewAnalysis />} />
            <Route path="/history" element={<History />} />
            <Route path="/vault" element={<ComplianceVault />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
