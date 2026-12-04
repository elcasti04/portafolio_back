import { Router } from "express";
import { getAllProyectos, createProyect, updateProyect, deleteProyect } from "../controllers/proyecto.controller.js";
import { authMiddleware, verifyAdmin } from '../middleware/auth.js'

const router = Router()

router.get('/', getAllProyectos)
router.post('/', authMiddleware, verifyAdmin, createProyect)
router.put('/:id', authMiddleware, verifyAdmin, updateProyect)
router.delete('/:id', authMiddleware, verifyAdmin, deleteProyect)

export default router