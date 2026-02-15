import { Router } from 'express';
import { getOffers, webhook } from '../controllers/offerController';

const router = Router();

router.get('/offers', getOffers);
router.post('/webhooks/offer-completed', webhook);

export default router;
