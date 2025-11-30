import { useEffect, useState } from 'react';
import { Card, CardContent, Typography, TextField, Button, Stack } from '@mui/material';
import { useUserName } from '../useUserName';

const API_BASE = 'http://localhost:4000';

export default function CommentsSection({ pageSlug }) {
    const [comments, setComments] = useState([]);
    const [body, setBody] = useState('');
    const [loading, setLoading] = useState(true);
    const { ensureUserName } = useUserName();

    async function fetchComments() {
        setLoading(true);
        const res = await fetch(`${API_BASE}/api/comments?pageSlug=${pageSlug}`);
        const data = await res.json();
        setComments(data);
        setLoading(false);
    }

    useEffect(() => {
        fetchComments();
    }, [pageSlug]);

    async function handleSubmit(e) {
        e.preventDefault();
        if (!body.trim()) return;

        const userName = ensureUserName();
        if (!userName) return;

        const res = await fetch(`${API_BASE}/api/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                pageSlug,
                userName,
                body: body.trim(),
            }),
        });

        const newComment = await res.json();
        setComments((prev) => [newComment, ...prev]);
        setBody('');
    }

    return (
        <Stack spacing={2} sx={{ mt: 4 }}>
            <Typography variant="h5">Comments</Typography>

            <form onSubmit={handleSubmit}>
                <Stack spacing={2}>
                    <TextField
                        label="Leave a comment"
                        multiline
                        minRows={2}
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        fullWidth
                    />

                    <Button type="submit" variant="contained">
                        Submit Comment
                    </Button>
                </Stack>
            </form>

            {loading ? (
                <Typography>Loading comments…</Typography>
            ) : (
                <Stack spacing={2}>
                    {comments.map((c) => (
                        <Card key={c.id}>
                            <CardContent>
                                <Typography variant="subtitle2">{c.user_name}</Typography>
                                <Typography variant="body2">{c.body}</Typography>
                        </CardContent>
                    </Card>
                ))}
                {comments.length === 0 && (
                    <Typography variant="body2">No comments yet. Be the first!</Typography>
                )}
            </Stack>
        )}
    </Stack>
);
}
