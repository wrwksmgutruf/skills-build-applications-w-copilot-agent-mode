import { Router } from 'express';
import { User } from '../models/User';
import { Team } from '../models/Team';
import { Activity } from '../models/Activity';
import { Leaderboard } from '../models/Leaderboard';
import { Workout } from '../models/Workout';

const router = Router();

const buildBaseUrl = () => {
  const codespaceName = process.env.CODESPACE_NAME;
  return codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
};

const createReadRoute = (paths: string[], model: any) => {
  for (const path of paths) {
    router.get(path, async (_req, res) => {
      try {
        const items = await model.find({});
        res.json(items);
      } catch (error) {
        res.status(500).json({ error: 'Failed to load data' });
      }
    });
  }
};

createReadRoute(['/users', '/users/'], User);
createReadRoute(['/teams', '/teams/'], Team);
createReadRoute(['/activities', '/activities/'], Activity);
createReadRoute(['/leaderboard', '/leaderboard/'], Leaderboard);
createReadRoute(['/workouts', '/workouts/'], Workout);

router.get('/config', (_req, res) => {
  res.json({
    baseUrl: buildBaseUrl(),
    port: 8000,
    codespaces: Boolean(process.env.CODESPACE_NAME),
  });
});

export default router;
