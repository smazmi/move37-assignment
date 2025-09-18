import { body, validationResult } from 'express-validator';

export const validateUserCreation = [
  body('name').isString().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

export const validatePollCreation = [
  body('question').isString().notEmpty().withMessage('Question is required'),
  body('options').isArray().withMessage('Options must be an array'),
  body('options.*.text').isString().notEmpty().withMessage('Option text is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

export const validateVote = [
  body('pollId').isInt().withMessage('Poll ID must be an integer'),
  body('optionId').isInt().withMessage('Option ID must be an integer'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];