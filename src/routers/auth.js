import { Router } from 'express';

import {
  loginUserController,
  logoutUserController,
  refreshSessionController,
  registerUserController,
} from '../controllers/auth.js';
import { validateBody } from '../middlewares/ValidateBody.js';
import {
  loginUserSchema,
  registerUserSchema,
} from '../validators/users.js';

const router = Router();

router.post(
  '/register',
  validateBody(registerUserSchema),
  registerUserController,
);

router.post(
  '/login',
  validateBody(loginUserSchema),
  loginUserController,
);

router.post('/refresh', refreshSessionController);

router.post('/logout', logoutUserController);

export default router;
