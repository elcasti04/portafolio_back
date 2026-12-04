import { Router } from 'express';
import { createVista, getAllVistas } from '../controllers/vistas.controller.js';
import { authMiddleware, verifyAdmin } from "../middleware/auth.js";

const router = Router();

router.post('/', createVista);
router.get('/', getAllVistas);

export default router;