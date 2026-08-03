import { Router } from 'express';

import {
  loginUserController,
  logoutUserController,
  refreshSessionController,
  registerUserController,
  requestResetTokenController,
  resetPasswordController,
} from '../controllers/auth.js';

import { validateBody } from '../middlewares/ValidateBody.js';

import {
  loginUserSchema,
  registerUserSchema,
} from '../validators/users.js';

import {
  requestResetEmailSchema,
  resetPasswordSchema,
} from '../validators/auth.js';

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

router.post(
  '/send-reset-email',
  validateBody(requestResetEmailSchema),
  requestResetTokenController,
);

router.post(
  '/reset-pwd',
  validateBody(resetPasswordSchema),
  resetPasswordController,
);

export default router;
