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

export default function DataModelingPage() {
  return (
    <Box>
      <Stack spacing={3}>
        <Box>
          <Chip label="Lesson 2" color="primary" sx={{ mb: 1 }} />
          <Typography variant="h4" gutterBottom>
            Data Modeling: Turning Ideas into Schemas
          </Typography>
          <Typography variant="body1">
            Data modeling is about slowing down and asking: <em>what are the core things
            in this problem, and how do they relate?</em> Before we write SQL, we draw a
            picture in our head of the entities and relationships.
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            In this project, the story is: &quot;On each page, we teach a concept, ask
            quiz questions, and let users vote and comment.&quot; From that story, we
            identified the entities: Question, Option, Vote, and Comment.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  From narrative to entities
                </Typography>
                <Typography variant="body1">
                  A simple modeling trick is to write the problem as a sentence and circle
                  the nouns:
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ mt: 1, fontStyle: 'italic', color: 'grey.300' }}
                >
                  &quot;On each <strong>page</strong>, we show <strong>questions</strong>{' '}
                  with multiple <strong>options</strong> and record <strong>votes</strong>{' '}
                  and <strong>comments</strong> from each <strong>user</strong>.&quot;
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  Nouns often become entities. In our schema, that gave us:
                </Typography>
                <Typography variant="body1" component="div" sx={{ mt: 1 }}>
                  • Page (represented by <code>page_slug</code>)<br />
                  • Question (<code>quiz_questions</code>)<br />
                  • Option (<code>quiz_options</code>)<br />
                  • Vote (<code>quiz_votes</code>)<br />
                  • Comment (<code>comments</code>)
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Relationships and cardinality
                </Typography>
                <Typography variant="body1">
                  Once we know the entities, we ask how they relate. The answers tell us
                  the <strong>cardinality</strong> of each relationship:
                </Typography>
                <Typography
                  variant="body1"
                  component="div"
                  sx={{ mt: 1, fontFamily: 'monospace', fontSize: 13 }}
                >
                  Page 1 ---&lt; Question *<br />
                  Question 1 ---&lt; Option *<br />
                  Question 1 ---&lt; Vote *<br />
                  Page 1 ---&lt; Comment *<br />
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  Each line reads as &quot;one Page has many Questions&quot;, &quot;one
                  Question has many Options&quot;, and so on. That&apos;s exactly what we
                  encode with foreign keys in the database.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Modeling business rules as constraints
            </Typography>
            <Typography variant="body1">
              Good data modeling doesn&apos;t just store data; it also encodes rules. In
              this app, one important rule is:
            </Typography>
            <Typography
              variant="body1"
              sx={{ mt: 1, fontStyle: 'italic', color: 'grey.200' }}
            >
              &quot;A user can only vote once per question, but they can change their vote.&quot;
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              Instead of enforcing that rule only in code, we modeled it as a database
              constraint:
            </Typography>
            <Typography
              variant="body1"
              component="div"
              sx={{ mt: 1, fontFamily: 'monospace', fontSize: 13 }}
            >
              UNIQUE (question_id, user_name)
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              This ensures that the database will reject any second vote for the same
              question and user combination. Our API uses an &quot;upsert&quot; to update
              the existing row instead, which is perfectly aligned with the rule.
            </Typography>
          </CardContent>
        </Card>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="h6" gutterBottom>
            Check your understanding
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            The questions below focus on entity-relationship thinking and how you would
            capture rules in the schema itself.
          </Typography>
          <Quiz pageSlug="data-modeling" />
        </Box>

        <CommentsSection pageSlug="data-modeling" />
      </Stack>
    </Box>
  );
}
