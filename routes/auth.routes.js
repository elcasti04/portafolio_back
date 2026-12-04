import { Router } from 'express'
import { Login } from '../controllers/login.controller.js'
import { registerUser } from '../controllers/user.controller.js'

const router = Router()

router.post('/', Login)
router.get('/', (req, res) => {
    res.status(200).json({ message: 'Ruta de autenticación' })
})
router.post('/registro', registerUser)

export default router
