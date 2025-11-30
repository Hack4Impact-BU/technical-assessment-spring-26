import {
  Typography,
  Box,
  Stack,
  Card,
  CardContent,
  Chip,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Quiz from '../components/Quiz';
import CommentsSection from '../components/CommentsSection';

export default function SqlQueriesPage() {
  return (
    <Box>
      <Stack spacing={3}>
        <Box>
          <Chip label="Lesson 3" color="primary" sx={{ mb: 1 }} />
          <Typography variant="h4" gutterBottom>
            SQL Queries Powering the App
          </Typography>
          <Typography variant="body1">
            SQL is the language we use to ask structured questions about relational data.
            In this project, we&apos;re using SQL in a very practical way: to fetch quiz
            questions, options, and live vote results, then shape them into the JSON that
            the React frontend expects.
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            There are three main building blocks you&apos;ll see:
          </Typography>
          <Typography variant="body1" component="div" sx={{ mt: 1 }}>
            • <strong>SELECT</strong> – choose which columns you want.<br />
            • <strong>WHERE</strong> – filter down to only the rows that matter.<br />
            • <strong>JOIN</strong> – connect rows from different tables based on keys.
          </Typography>
        </Box>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              The main quiz query
            </Typography>
            <Typography variant="body1">
              To display the quiz, we need each question, its options, and the names of
              people who voted for each option. That comes from a single joined query:
            </Typography>
            <Box
              component="pre"
              sx={{
                mt: 1,
                fontSize: 12,
                p: 1.5,
                borderRadius: 1,
                bgcolor: 'rgba(15,23,42,0.9)',
                overflowX: 'auto',
              }}
            >
{`SELECT
  q.id   AS question_id,
  q.question_text,
  o.id   AS option_id,
  o.option_text,
  o.is_correct,
  v.user_name
FROM quiz_questions q
JOIN quiz_options o
  ON o.question_id = q.id
LEFT JOIN quiz_votes v
  ON v.option_id = o.id
WHERE q.page_slug = $1
ORDER BY q.id, o.id;`}
            </Box>

            <Accordion sx={{ mt: 2 }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="subtitle2">
                  How this maps to what you see on the screen
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body1" component="div">
                  • The <code>JOIN quiz_options</code> ensures that each question comes
                    with all of its answer options.<br />
                  • The <code>LEFT JOIN quiz_votes</code> makes sure we still see options
                    even if nobody has voted yet; those options just have no user names.<br />
                  • For each <code>option_id</code>, we gather all the <code>user_name</code>
                    values into an array in the backend. The frontend then displays the
                    count and the name chips based on that list.<br />
                  • The <code>WHERE q.page_slug = $1</code> filter means we reuse the same
                    query for each page, just plugging in a different slug.
                </Typography>
              </AccordionDetails>
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Upserts: insert or update a vote
            </Typography>
            <Typography variant="body1">
              When you vote, we use an <strong>upsert</strong> pattern. The SQL looks like:
            </Typography>
            <Box
              component="pre"
              sx={{
                mt: 1,
                fontSize: 12,
                p: 1.5,
                borderRadius: 1,
                bgcolor: 'rgba(15,23,42,0.9)',
                overflowX: 'auto',
              }}
            >
{`INSERT INTO quiz_votes (question_id, option_id, user_name)
VALUES ($1, $2, $3)
ON CONFLICT (question_id, user_name)
DO UPDATE SET option_id = EXCLUDED.option_id;`}
            </Box>
            <Typography variant="body1" sx={{ mt: 1 }}>
              The <code>ON CONFLICT</code> clause ties directly back to the modeling
              decision we made earlier. Instead of allowing duplicate rows, we&apos;re
              saying: &quot;if this user already has a vote for this question, just update
              it.&quot; That keeps the data clean and matches the UX you experience.
            </Typography>
          </CardContent>
        </Card>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="h6" gutterBottom>
            Check your understanding
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            The questions below focus on what JOINs do, and how WHERE fits into the
            picture when you query across multiple tables.
          </Typography>
          <Quiz pageSlug="sql-queries" />
        </Box>

        <CommentsSection pageSlug="sql-queries" />
      </Stack>
    </Box>
  );
}

