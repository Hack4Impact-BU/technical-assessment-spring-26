import {
  Typography,
  Box,
  Stack,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
} from '@mui/material';
import Quiz from '../components/Quiz';
import CommentsSection from '../components/CommentsSection';

export default function RelationalBasicsPage() {
  return (
    <Box>
      <Stack spacing={3}>
        <Box>
          <Chip label="Lesson 1" color="primary" sx={{ mb: 1 }} />
          <Typography variant="h4" gutterBottom>
            Relational Database Basics
          </Typography>
          <Typography variant="body1">
            When people say “database,” they often mean a <strong>relational database</strong>.
            Relational databases store data in <em>tables</em>. Each table is like a spreadsheet:
            it has rows and columns. But unlike a random spreadsheet, a relational database
            also captures how tables relate to each other.
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            For example, imagine a simple school system. You might have:
          </Typography>
          <Typography variant="body1" component="div" sx={{ mt: 1 }}>
            • A <strong>students</strong> table with one row per student.<br />
            • A <strong>courses</strong> table with one row per course.<br />
            • An <strong>enrollments</strong> table that says &quot;this student is in this
            course.&quot;
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            Instead of repeating the same student name in every course row, we give each student
            a stable ID and reference that ID from other tables. That&apos;s the core idea of
            relational modeling.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Primary keys: stable identities
                </Typography>
                <Typography variant="body1">
                  A <strong>primary key</strong> is a column (or set of columns) that uniquely
                  identifies each row in a table. In this project:
                </Typography>
                <Typography variant="body1" component="div" sx={{ mt: 1 }}>
                  • <code>quiz_questions.id</code> uniquely identifies each question.<br />
                  • <code>quiz_options.id</code> uniquely identifies each answer option.<br />
                  • <code>comments.id</code> uniquely identifies each comment you write.
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  We never rely on text like question text itself as an ID, because text can
                  change. Primary keys give us stable anchors to connect tables.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Foreign keys: connecting tables
                </Typography>
                <Typography variant="body1">
                  A <strong>foreign key</strong> is a column that points to a primary key in
                  another table. It expresses a relationship directly in the schema.
                </Typography>
                <Typography variant="body1" component="div" sx={{ mt: 1 }}>
                  In this app:
                </Typography>
                <Typography variant="body1" component="div">
                  • <code>quiz_options.question_id</code> is a foreign key to{' '}
                  <code>quiz_questions.id</code>.<br />
                  • <code>quiz_votes.option_id</code> is a foreign key to{' '}
                  <code>quiz_options.id</code>.<br />
                  • <code>quiz_votes.question_id</code> is a foreign key to{' '}
                  <code>quiz_questions.id</code>.
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  These links let us say “this option belongs to that question” and “this vote
                  belongs to that question and option” in a way the database can enforce.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              How this app uses relational structure
            </Typography>
            <Typography variant="body1">
              When you load a quiz page, the backend runs a SQL query that joins the
              <code>quiz_questions</code>, <code>quiz_options</code>, and
              <code>quiz_votes</code> tables together using primary and foreign keys. That&apos;s
              how we get from raw rows to &quot;Question with its options and the list of people
              who chose each option.&quot;
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              The entire quiz and comment feature is really just a demonstration of how relational
              databases shine at organizing connected data.
            </Typography>
          </CardContent>
        </Card>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="h6" gutterBottom>
            Check your understanding
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Answer the questions below. Pay attention to how the answers relate to primary and
            foreign keys, and how they would affect our schema.
          </Typography>
          <Quiz pageSlug="relational-basics" />
        </Box>

        <CommentsSection pageSlug="relational-basics" />
      </Stack>
    </Box>
  );
}
