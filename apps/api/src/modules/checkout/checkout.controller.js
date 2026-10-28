import express from 'express';
import {
  createCheckoutSession,
  confirmCheckoutSession,
} from './checkout.service.js';

const router = express.Router();

router.post('/create-session', createCheckoutSession);
router.post('/confirm', confirmCheckoutSession);

export default router;
