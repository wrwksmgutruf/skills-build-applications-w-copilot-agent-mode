import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkout extends Document {
  title: string;
  duration: number;
  difficulty: string;
  focus: string;
}

const workoutSchema = new Schema<IWorkout>({
  title: { type: String, required: true, unique: true },
  duration: { type: Number, required: true },
  difficulty: { type: String, required: true },
  focus: { type: String, default: 'Full body' },
});

export const Workout = mongoose.model<IWorkout>('Workout', workoutSchema);
