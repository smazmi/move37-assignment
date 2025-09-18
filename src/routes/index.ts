import { Application } from 'express';
import userRoutes from './userRoutes';
import pollRoutes from './pollRoutes';
import voteRoutes from './voteRoutes';

export const setupRoutes = (app: Application) => {
    app.use('/api/users', userRoutes);
    app.use('/api/polls', pollRoutes);
    app.use('/api/votes', voteRoutes);
};