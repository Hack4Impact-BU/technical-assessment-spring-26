import {
  Box,
  Typography,
  Stack,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Divider,
} from '@mui/material';
import TimelineIcon from '@mui/icons-material/Timeline';
import SchoolIcon from '@mui/icons-material/School';
import BoltIcon from '@mui/icons-material/Bolt';
import { Link as RouterLink } from 'react-router-dom';

export default function HomePage() {
  return (
    <Box>
      {/* Hero */}
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={7}>
          <Stack spacing={2}>
            <Chip
              label="Interactive Learning Booth"
              color="secondary"
              icon={<BoltIcon />}
              sx={{ alignSelf: 'flex-start' }}
            />
            <Typography variant="h3">
              Demystifying Databases &amp; Data Modeling
            </Typography>
            <Typography variant="body1" sx={{ fontSize: 18, color: 'grey.300' }}>
              This mini-app is designed like an IdeaCon convention booth. Each
              section is a short lesson: you read a focused explanation, see how
              it shows up in real schema / SQL, then answer quiz questions and
              discuss in the comments.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 1 }}>
              <Button
                variant="contained"
                size="large"
                component={RouterLink}
                to="/relational-basics"
              >
                Start with Relational Basics
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={RouterLink}
                to="/data-modeling"
              >
                Jump to Data Modeling
              </Button>
            </Stack>
          </Stack>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card
            sx={{
              bgcolor: 'background.paper',
              border: '1px solid rgba(148,163,184,0.4)',
              boxShadow: '0 18px 50px rgba(15,23,42,0.8)',
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" color="secondary" gutterBottom>
                What you&apos;ll learn
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">
                  • How relational databases structure data into connected tables.
                </Typography>
                <Typography variant="body2">
                  • How to model real-world problems as entities and relationships.
                </Typography>
                <Typography variant="body2">
                  • How SQL queries join tables to power features like live quiz
                  results.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Learning path */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" gutterBottom>
          Recommended path
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                  <TimelineIcon fontSize="small" color="primary" />
                  <Typography variant="subtitle2">1. Relational Basics</Typography>
                </Stack>
                <Typography variant="body2">
                  Understand tables, primary keys, and foreign keys. You&apos;ll
                  connect this to the actual schema that backs the quiz and comments.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                  <SchoolIcon fontSize="small" color="primary" />
                  <Typography variant="subtitle2">2. Data Modeling</Typography>
                </Stack>
                <Typography variant="body2">
                  Practice turning vague ideas like &quot;users vote on questions&quot;
                  into concrete tables, relationships, and constraints.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                  <BoltIcon fontSize="small" color="primary" />
                  <Typography variant="subtitle2">3. SQL & Queries</Typography>
                </Stack>
                <Typography variant="body2">
                  See the exact SQL that powers the app, and how joins and aggregations
                  turn raw rows into the UI you see.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      <Divider sx={{ my: 5, borderColor: 'rgba(148,163,184,0.3)' }} />

      <Typography variant="body2" color="grey.400">
        Tip: As you go through each page, pretend you&apos;re explaining it to a
        non-technical friend. That&apos;s exactly the skill interviewers are testing
        when they ask you to talk through your project.
      </Typography>
    </Box>
  );
}
