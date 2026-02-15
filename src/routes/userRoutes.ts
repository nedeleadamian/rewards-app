import express from 'express';
import { getBalance, addPoints, deductPoints } from '../controllers/userController';

const router = express.Router();

router.get('/:id/balance', getBalance);
router.post('/:id/points/add', addPoints);
router.post('/:id/points/deduct', deductPoints);

export default router;
