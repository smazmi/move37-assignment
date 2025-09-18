import { Router } from 'express';
import { createUser, getUser, loginUser, getCurrentUser } from '../controllers/userController';
import { authenticate } from '../middleware/auth';

const router = Router();

// Route to create a new user (register)
router.post('/', createUser);

// Route to login user
router.post('/login', loginUser);

// Route to get current user (requires authentication)
router.get('/me', authenticate, getCurrentUser);

// Route to retrieve a user by ID
router.get('/:id', getUser);

export default router;