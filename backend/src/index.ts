import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { authRouter } from './routes/auth';
import { progressRouter } from './routes/progress';
import { notesRouter } from './routes/notes';
import { streaksRouter } from './routes/streaks';
import { quizRouter } from './routes/quiz';
import { challengesRouter } from './routes/challenges';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:8080';

app.use(cors({
  origin: CLIENT_ORIGIN,
  credentials: true
}));
app.use(express.json());

// Health check
app.get('/health', (_, res) => res.json({ ok: true, ts: new Date().toISOString() }));

// Routes
app.use('/auth', authRouter);
app.use('/progress', progressRouter);
app.use('/notes', notesRouter);
app.use('/streaks', streaksRouter);
app.use('/quiz', quizRouter);
app.use('/challenges', challengesRouter);

// Global error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Blockchain Academy API listening on port ${PORT}`);
});
