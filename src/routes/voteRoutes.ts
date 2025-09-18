import { Router } from 'express';
import { submitVote } from '../controllers/voteController';
import { authenticate } from '../middleware/auth';

const router = Router();

// Route to submit a vote for a specific poll option (requires authentication)
router.post('/', authenticate, submitVote);

export default router;