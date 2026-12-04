import { getAllReseñas, getOneReseña, createReseña, updateReseña, deleteReseña } from '../controllers/reseña.controller.js'
import { Router } from 'express'
import { authMiddleware, verifyAdmin } from '../middleware/auth.js'

const router = Router()

router.get('/', getAllReseñas)
router.get('/:id', getOneReseña)
router.post('/', createReseña)
router.put('/:id', authMiddleware, verifyAdmin, updateReseña)
router.delete('/:id', authMiddleware, verifyAdmin, deleteReseña)


export default router