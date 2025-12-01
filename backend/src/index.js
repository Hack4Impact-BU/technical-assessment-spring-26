const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Basic root route
app.get('/', (req, res) => {
    res.json({ message: 'IdeaCon backend is running!' });
});

// Health check route (already tested)
app.get('/api/health', async (req, res) => {
    try {
        const result = await db.query('SELECT NOW()');
        res.json({ status: 'ok', time: result.rows[0].now });
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: 'error', error: err.message });
    }
});

/**
 * COMMENTS
 *  - GET /api/comments?pageSlug=relational-basics
 *  - POST /api/comments { pageSlug, userName, body }
 */

// Get comments for a page
app.get('/api/comments', async (req, res) => {
    const { pageSlug } = req.query;
    if (!pageSlug) {
        return res.status(400).json({ error: 'pageSlug is required' });
    }

    try {
        const result = await db.query(
        'SELECT id, page_slug, user_name, body, created_at FROM comments WHERE page_slug = $1 ORDER BY created_at DESC',
        [pageSlug]
    );
    res.json(result.rows);
    } catch (err) {
    console.error('Error fetching comments:', err);
    res.status(500).json({ error: 'Internal server error' });
    }
});

// Add a new comment
app.post('/api/comments', async (req, res) => {
    const { pageSlug, userName, body } = req.body;

    if (!pageSlug || !userName || !body) {
        return res.status(400).json({ error: 'pageSlug, userName, and body are required' });
    }

    try {
        const result = await db.query(
        `INSERT INTO comments (page_slug, user_name, body)
        VALUES ($1, $2, $3)
        RETURNING id, page_slug, user_name, body, created_at`,
        [pageSlug, userName, body]
    );
    res.status(201).json(result.rows[0]);
    } catch (err) {
    console.error('Error inserting comment:', err);
    res.status(500).json({ error: 'Internal server error' });
    }
});

/**
 * QUIZ
 *  - GET /api/quiz/questions?pageSlug=data-modeling
 *  - POST /api/quiz/vote { questionId, optionId, userName }
 */

// Get questions + options + votes for a page
app.get('/api/quiz/questions', async (req, res) => {
    const { pageSlug } = req.query;
    if (!pageSlug) {
    return res.status(400).json({ error: 'pageSlug is required' });
    }

    try {
        const result = await db.query(
        `
        SELECT
            q.id AS question_id,
            q.question_text,
            o.id AS option_id,
            o.option_text,
            o.is_correct,
            v.user_name
        FROM quiz_questions q
        JOIN quiz_options o ON o.question_id = q.id
        LEFT JOIN quiz_votes v ON v.option_id = o.id
        WHERE q.page_slug = $1
        ORDER BY q.id, o.id;
        `,
        [pageSlug]
    );

    // Shape into nested structure: [{id, text, options: [{id, text, isCorrect, voters: []}]}]
    const questionsMap = new Map();

    for (const row of result.rows) {
        if (!questionsMap.has(row.question_id)) {
            questionsMap.set(row.question_id, {
            id: row.question_id,
            questionText: row.question_text,
            options: [],
        });
    }

    const question = questionsMap.get(row.question_id);

    let option = question.options.find((opt) => opt.id === row.option_id);
    if (!option) {
        option = {
            id: row.option_id,
            optionText: row.option_text,
            isCorrect: row.is_correct,
            voters: [],
        };
        question.options.push(option);
    }

    if (row.user_name) {
        option.voters.push(row.user_name);
    }
}

    res.json(Array.from(questionsMap.values()));
    } catch (err) {
    console.error('Error fetching quiz questions:', err);
    res.status(500).json({ error: 'Internal server error' });
    }
});

// Submit or update a vote
app.post('/api/quiz/vote', async (req, res) => {
    const { questionId, optionId, userName } = req.body;

    if (!questionId || !optionId || !userName) {
        return res.status(400).json({ error: 'questionId, optionId, and userName are required' });
    }

    try {
    await db.query(
        `
        INSERT INTO quiz_votes (question_id, option_id, user_name)
        VALUES ($1, $2, $3)
        ON CONFLICT (question_id, user_name)
        DO UPDATE SET option_id = EXCLUDED.option_id;
        `,
        [questionId, optionId, userName]
    );

    // Return updated data for this page (simplest: re-fetch by question's page)
    const qRes = await db.query(
        'SELECT page_slug FROM quiz_questions WHERE id = $1',
        [questionId]
    );
    const pageSlug = qRes.rows[0].page_slug;

    const result = await db.query(
        `
        SELECT
            q.id AS question_id,
            q.question_text,
            o.id AS option_id,
            o.option_text,
            o.is_correct,
            v.user_name
        FROM quiz_questions q
        JOIN quiz_options o ON o.question_id = q.id
        LEFT JOIN quiz_votes v ON v.option_id = o.id
        WHERE q.page_slug = $1
        ORDER BY q.id, o.id;
        `,
        [pageSlug]
    );

    const questionsMap = new Map();
    for (const row of result.rows) {
        if (!questionsMap.has(row.question_id)) {
            questionsMap.set(row.question_id, {
                id: row.question_id,
                questionText: row.question_text,
                options: [],
        });
    }

    const question = questionsMap.get(row.question_id);
    let option = question.options.find((opt) => opt.id === row.option_id);
    if (!option) {
        option = {
            id: row.option_id,
            optionText: row.option_text,
            isCorrect: row.is_correct,
            voters: [],
        };
        question.options.push(option);
    }

    if (row.user_name) {
        option.voters.push(row.user_name);
    }
}

    res.json(Array.from(questionsMap.values()));
    } catch (err) {
    console.error('Error inserting quiz vote:', err);
    res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});