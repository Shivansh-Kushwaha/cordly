import express from 'express'
import { protectRoute } from '../middleware/auth_middleware.js';
import { getUsersForSidebar, getMessages,sendMessage } from '../controllers/messgae_controllers.js';

const router=express.Router();

router.get('/user',protectRoute,getUsersForSidebar);

router.get('/:id',protectRoute,getMessages);

router.post('/send/:id',protectRoute,sendMessage);

export default router;