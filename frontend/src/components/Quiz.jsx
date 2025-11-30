import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Chip,
  Box,
} from '@mui/material';
import { useUserName } from '../useUserName';

const API_BASE = 'http://localhost:4000';

export default function Quiz({ pageSlug }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userName, ensureUserName } = useUserName();

  async function fetchQuestions() {
    setLoading(true);
    const res = await fetch(`${API_BASE}/api/quiz/questions?pageSlug=${pageSlug}`);
    const data = await res.json();
    setQuestions(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchQuestions();
  }, [pageSlug]);

  async function handleVote(questionId, optionId) {
    const name = ensureUserName();
    if (!name) return;

    const res = await fetch(`${API_BASE}/api/quiz/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId, optionId, userName: name }),
    });
    const data = await res.json();
    setQuestions(data);
  }

  if (loading) {
    return <Typography>Loading quiz…</Typography>;
  }

  return (
    <Stack spacing={3} sx={{ mt: 3 }}>
      {questions.map((q) => {
        // Figure out what THIS user picked for this question
        const selectedOption = userName
          ? q.options.find((opt) => opt.voters.includes(userName))
          : null;
        const selectedOptionId = selectedOption?.id;
        const isCurrentUserCorrect = selectedOption?.isCorrect || false;
        const hasAnswered = !!selectedOptionId;

        return (
          <Card
            key={q.id}
            sx={{
              border: '1px solid rgba(148,163,184,0.35)',
              background:
                'linear-gradient(135deg, rgba(15,23,42,0.95), rgba(15,23,42,0.9))',
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {q.questionText}
              </Typography>

              <Stack spacing={1.5}>
                {q.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  let color = 'primary';
                  let variant = 'outlined';

                  if (hasAnswered) {
                    if (opt.isCorrect && isSelected) {
                      color = 'success';
                      variant = 'contained';
                    } else if (opt.isCorrect) {
                      color = 'success';
                      variant = 'outlined';
                    } else if (isSelected && !opt.isCorrect) {
                      color = 'error';
                      variant = 'contained';
                    }
                  }

                  return (
                    <Stack
                      key={opt.id}
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={1}
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                      justifyContent="space-between"
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Button
                          variant={variant}
                          color={color}
                          onClick={() => handleVote(q.id, opt.id)}
                          size="small"
                        >
                          {opt.optionText}
                        </Button>
                        {hasAnswered && isSelected && (
                          <Chip
                            label={opt.isCorrect ? 'Your answer ✓' : 'Your answer'}
                            size="small"
                            color={opt.isCorrect ? 'success' : 'default'}
                          />
                        )}
                        {hasAnswered && opt.isCorrect && !isSelected && (
                          <Chip
                            label="Correct answer"
                            size="small"
                            color="success"
                            variant="outlined"
                          />
                        )}
                      </Stack>

                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="body2">
                          {opt.voters.length} vote
                          {opt.voters.length !== 1 ? 's' : ''}
                        </Typography>
                        {opt.voters.length > 0 && (
                          <Stack direction="row" spacing={0.5} flexWrap="wrap">
                            {opt.voters.map((name, idx) => (
                              <Chip key={idx} label={name} size="small" />
                            ))}
                          </Stack>
                        )}
                      </Stack>
                    </Stack>
                  );
                })}
              </Stack>

              {hasAnswered && (
                <Box sx={{ mt: 2 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: isCurrentUserCorrect ? 'success.main' : 'error.main',
                      fontWeight: 500,
                    }}
                  >
                    {isCurrentUserCorrect
                      ? 'Correct! 🎉 Your answer matches the explanation above.'
                      : 'Not quite — the correct option is highlighted in green. Re-read the explanation above and see why that answer fits the schema/SQL behavior.'}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        );
      })}
    </Stack>
  );
}

