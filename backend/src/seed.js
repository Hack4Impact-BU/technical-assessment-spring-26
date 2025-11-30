const db = require('./db');

async function seed() {
  try {
    console.log('Clearing existing quiz data...');
    await db.query('DELETE FROM quiz_votes');
    await db.query('DELETE FROM quiz_options');
    await db.query('DELETE FROM quiz_questions');

    async function addQuestion(pageSlug, questionText, options) {
      const qRes = await db.query(
        'INSERT INTO quiz_questions (page_slug, question_text) VALUES ($1, $2) RETURNING id',
        [pageSlug, questionText]
      );
      const questionId = qRes.rows[0].id;

      for (const opt of options) {
        await db.query(
          'INSERT INTO quiz_options (question_id, option_text, is_correct) VALUES ($1, $2, $3)',
          [questionId, opt.text, !!opt.isCorrect]
        );
      }

      return questionId;
    }

    // -------- Relational Basics (3 questions) --------
    await addQuestion('relational-basics',
  'In a relational database, what does a foreign key represent?',
  [
    // Make the FIRST option correct here
    { text: 'A link from one table to a primary key in another table', isCorrect: true },
    { text: 'A unique identifier for each row in a table', isCorrect: false },
    { text: 'A backup copy of your database', isCorrect: false },
    { text: 'A column that stores encrypted values', isCorrect: false },
  ]
);

await addQuestion('relational-basics',
  'Why do we prefer using numeric primary keys (like id) instead of names as identifiers?',
  [
    // Put the correct one THIRD here
    { text: 'Names are always unique and never change', isCorrect: false },
    { text: 'Databases can only store numbers as keys', isCorrect: false },
    { text: 'Numeric keys are shorter, stable, and don’t change if the name changes', isCorrect: true },
    { text: 'It makes the UI look nicer', isCorrect: false },
  ]
);

await addQuestion('relational-basics',
  'Which of these best describes the relationship between quiz_questions and quiz_options in this app?',
  [
    // Put the correct one FOURTH here
    { text: 'One question has exactly one option', isCorrect: false },
    { text: 'Many questions share the same single option row', isCorrect: false },
    { text: 'There is no relationship between them', isCorrect: false },
    { text: 'One question can have many options', isCorrect: true },
  ]
);

    // -------- Data Modeling (3 questions) --------
    await addQuestion('data-modeling',
      'Which relationship is best described as "one-to-many"?',
      [
        { text: 'Student ↔ Course (students take many courses, courses have many students)', isCorrect: false },
        { text: 'Country ↔ Capital City (one-to-one)', isCorrect: false },
        { text: 'Customer → Orders (one customer has many orders)', isCorrect: true },
        { text: 'User ↔ User (friendship graph)', isCorrect: false },
      ]
    );

    await addQuestion('data-modeling',
      'In this app, where do we encode the rule "a user can only vote once per question"?',
      [
        { text: 'Only in the React UI', isCorrect: false },
        { text: 'In a UNIQUE constraint on (question_id, user_name) in quiz_votes', isCorrect: true },
        { text: 'By manually deleting old votes in JavaScript', isCorrect: false },
        { text: 'We do not encode that rule anywhere', isCorrect: false },
      ]
    );

    await addQuestion('data-modeling',
      'What is the main benefit of modeling business rules as database constraints?',
      [
        { text: 'It makes the frontend code shorter', isCorrect: false },
        { text: 'Constraints are only useful for performance tuning', isCorrect: false },
        { text: 'It makes SQL impossible to use', isCorrect: false },
        { text: 'The database prevents invalid data even if application code has bugs', isCorrect: true },
      ]
    );

    // -------- SQL & Queries (3 questions) --------
    await addQuestion('sql-queries',
      'What does an INNER JOIN do?',
      [
        { text: 'Returns all rows from both tables, matched or not', isCorrect: false },
        { text: 'Returns only rows that match in both joined tables', isCorrect: true },
        { text: 'Deletes rows that do not match', isCorrect: false },
        { text: 'Creates a new empty table', isCorrect: false },
      ]
    );

    await addQuestion('sql-queries',
      'Why do we use a LEFT JOIN from quiz_options to quiz_votes in this app?',
      [
        { text: 'So options without any votes still appear in the results', isCorrect: true },
        { text: 'So options disappear when they have zero votes', isCorrect: false },
        { text: 'LEFT JOIN is always faster than INNER JOIN', isCorrect: false },
        { text: 'We cannot join more than two tables with INNER JOIN', isCorrect: false },
      ]
    );

    await addQuestion('sql-queries',
      'What is the role of the WHERE clause in our quiz query?',
      [
        { text: 'It limits results to questions for a specific page_slug', isCorrect: true },
        { text: 'It randomly shuffles the order of questions', isCorrect: false },
        { text: 'It controls which columns are visible in the SELECT list', isCorrect: false },
        { text: 'It is only used to enforce foreign keys', isCorrect: false },
      ]
    );

    console.log('Seeding complete!');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    process.exit();
  }
}

seed();
