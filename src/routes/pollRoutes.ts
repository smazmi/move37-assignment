import { Router } from 'express';
import { createPoll, getAllPolls, getPollById } from '../controllers/pollController';
import { authenticate, optionalAuth } from '../middleware/auth';

const router = Router();

// Route to create a new poll (requires authentication)
router.post('/', authenticate, createPoll);

// Route to get all polls (optional authentication for user-specific data)
router.get('/', optionalAuth, getAllPolls);

// Route to get a specific poll by ID (optional authentication)
router.get('/:id', optionalAuth, getPollById);

export default router;