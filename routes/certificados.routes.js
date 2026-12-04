import { Router } from 'express'
import { getAllCertificados, createCertificado, deleteCertificado } from '../controllers/certificado.controlle.js'
import { authMiddleware, verifyAdmin } from '../middleware/auth.js'
const router = Router()

router.get('/', getAllCertificados)
router.post('/', authMiddleware, verifyAdmin, createCertificado)
router.delete('/:id', authMiddleware, verifyAdmin, deleteCertificado)

export default router