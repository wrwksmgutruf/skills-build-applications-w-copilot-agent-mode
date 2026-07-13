import mongoose from 'mongoose';
import { User } from '../models/User';
import { Team } from '../models/Team';
import { Activity } from '../models/Activity';
import { Leaderboard } from '../models/Leaderboard';
import { Workout } from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
      { name: 'Avery Chen', email: 'avery@octofit.dev', role: 'member', fitnessGoal: 'Build endurance' },
      { name: 'Jordan Lee', email: 'jordan@octofit.dev', role: 'captain', fitnessGoal: 'Increase strength' },
      { name: 'Mina Patel', email: 'mina@octofit.dev', role: 'member', fitnessGoal: 'Improve mobility' },
    ]);

    const teams = await Team.insertMany([
      { name: 'Morning Movers', members: 8, focus: 'Endurance' },
      { name: 'Night Riders', members: 5, focus: 'Strength' },
    ]);

    const activities = await Activity.insertMany([
      { type: 'Run', duration: 34, calories: 410, date: new Date('2026-07-10') },
      { type: 'Cycling', duration: 45, calories: 360, date: new Date('2026-07-11') },
      { type: 'Yoga', duration: 25, calories: 180, date: new Date('2026-07-12') },
    ]);

    const leaderboard = await Leaderboard.insertMany([
      { name: users[0].name, points: 1240, rank: 1 },
      { name: users[1].name, points: 1185, rank: 2 },
      { name: users[2].name, points: 1025, rank: 3 },
    ]);

    const workouts = await Workout.insertMany([
      { title: 'HIIT Circuit', duration: 25, difficulty: 'Intermediate', focus: 'Cardio' },
      { title: 'Strength Builder', duration: 40, difficulty: 'Advanced', focus: 'Upper body' },
      { title: 'Mobility Flow', duration: 20, difficulty: 'Beginner', focus: 'Flexibility' },
    ]);

    console.log('Seeded users:', users.length);
    console.log('Seeded teams:', teams.length);
    console.log('Seeded activities:', activities.length);
    console.log('Seeded leaderboard:', leaderboard.length);
    console.log('Seeded workouts:', workouts.length);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
