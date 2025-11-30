import { Routes, Route, Link } from 'react-router-dom';
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from '@mui/material';
import HomePage from './pages/HomePage';
import RelationalBasicsPage from './pages/RelationalBasicsPage';
import DataModelingPage from './pages/DataModelingPage';
import SqlQueriesPage from './pages/SqlQueriesPage';

function App() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top, rgba(99,102,241,0.35), transparent 60%)',
      }}
    >
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'rgba(15,23,42,0.9)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(148,163,184,0.3)',
        }}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            IdeaCon • Databases & Data Modeling
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/relational-basics">
            Relational Basics
          </Button>
          <Button color="inherit" component={Link} to="/data-modeling">
            Data Modeling
          </Button>
          <Button color="inherit" component={Link} to="/sql-queries">
            SQL & Queries
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, pb: 8 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/relational-basics" element={<RelationalBasicsPage />} />
          <Route path="/data-modeling" element={<DataModelingPage />} />
          <Route path="/sql-queries" element={<SqlQueriesPage />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
