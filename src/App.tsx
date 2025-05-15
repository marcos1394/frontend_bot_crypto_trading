// src/App.tsx
import { BrowserRouter, Routes, Route, Link as RouterLink } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemButton, ListItemText, CssBaseline } from '@mui/material';

// Importar páginas (las crearemos después)
// import DashboardPage from './pages/DashboardPage';
import StrategiesPage from './pages/StrategiesPage'; // Asumiendo que creamos esta página
// import BacktestPage from './pages/BacktestPage';
// import LiveMonitorPage from './pages/LiveMonitorPage';

const drawerWidth = 240; // Ancho del menú lateral

function App() {
  // Placeholder simple para las páginas
  const DashboardPage = () => <Typography variant="h4" sx={{ p: 3 }}>Dashboard</Typography>;
  const BacktestPage = () => <Typography variant="h4" sx={{ p: 3 }}>Backtesting</Typography>;
  const LiveMonitorPage = () => <Typography variant="h4" sx={{ p: 3 }}>Live Monitor</Typography>;
  const OptimizationPage = () => <Typography variant="h4" sx={{ p: 3 }}>Optimization</Typography>;
  const ValidationPage = () => <Typography variant="h4" sx={{ p: 3 }}>Validation</Typography>;


  return (
    <BrowserRouter>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline /> {/* Normaliza estilos y aplica tema base MUI */}
        <AppBar
          position="fixed"
          sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
        >
          <Toolbar>
            <Typography variant="h6" noWrap component="div">
              Trading Bot CTO Project
            </Typography>
          </Toolbar>
        </AppBar>
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
          }}
        >
          <Toolbar /> {/* Espaciador para que contenido quede debajo del AppBar */}
          <Box sx={{ overflow: 'auto' }}>
            <List>
              {[ // Definir elementos del menú
                { text: 'Dashboard', path: '/' },
                { text: 'Strategies', path: '/strategies' },
                { text: 'Backtesting', path: '/backtest' },
                { text: 'Optimization', path: '/optimize' },
                { text: 'Validation', path: '/validate' },
                { text: 'Live Monitor', path: '/live' },
              ].map((item) => (
                <ListItem key={item.text} disablePadding>
                  <ListItemButton component={RouterLink} to={item.path}>
                    <ListItemText primary={item.text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Toolbar /> {/* Otro espaciador */}
          {/* Definir las rutas y qué componente renderizar */}
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/strategies" element={<StrategiesPage />} />
            <Route path="/backtest" element={<BacktestPage />} />
            <Route path="/optimize" element={<OptimizationPage />} />
            <Route path="/validate" element={<ValidationPage />} />
            <Route path="/live" element={<LiveMonitorPage />} />
            {/* Añadir ruta para 404 Not Found si quieres */}
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}

export default App;