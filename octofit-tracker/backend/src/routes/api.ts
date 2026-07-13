import { randomUUID } from 'crypto';
import { Router } from 'express';

const router = Router();

const users = [
  { id: 'user-1', name: 'Avery', email: 'avery@octofit.dev', role: 'member' },
];

const teams = [
  { id: 'team-1', name: 'Morning Movers', members: 4, focus: 'Endurance' },
];

const activities = [
  { id: 'activity-1', type: 'Run', duration: 30, calories: 320 },
];

const leaderboard = [
  { id: 'leader-1', name: 'Avery', points: 1240 },
];

const workouts = [
  { id: 'workout-1', title: 'HIIT Circuit', duration: 25, difficulty: 'Intermediate' },
];

const buildBaseUrl = () => {
  const codespaceName = process.env.CODESPACE_NAME;
  return codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
};

const createResourceRoute = (paths: string[], resource: Array<Record<string, unknown>>) => {
  for (const path of paths) {
    router.get(path, (_req, res) => {
      res.json(resource);
    });

    router.post(path, (req, res) => {
      const payload = req.body as Record<string, unknown>;
      const item = { id: randomUUID(), ...payload };
      resource.push(item);
      res.status(201).json(item);
    });
  }
};

createResourceRoute(['/users', '/users/'], users as Array<Record<string, unknown>>);
createResourceRoute(['/teams', '/teams/'], teams as Array<Record<string, unknown>>);
createResourceRoute(['/activities', '/activities/'], activities as Array<Record<string, unknown>>);
createResourceRoute(['/leaderboard', '/leaderboard/'], leaderboard as Array<Record<string, unknown>>);
createResourceRoute(['/workouts', '/workouts/'], workouts as Array<Record<string, unknown>>);

router.get('/config', (_req, res) => {
  res.json({
    baseUrl: buildBaseUrl(),
    port: 8000,
    codespaces: Boolean(process.env.CODESPACE_NAME),
  });
});

export default router;
