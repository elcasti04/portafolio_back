import { getUsers, getUserById, createUser, deletedUser, updateUser, getProfile } from '../controllers/user.controller.js'
import { getAllReseñas, deleteReseña } from '../controllers/reseña.controller.js'
import { Router } from 'express'
import { authMiddleware, verifyAdmin } from "../middleware/auth.js";


const router = Router()


router.use(authMiddleware);

router.get('/perfil', getProfile)
router.use(verifyAdmin)

router.get('/', getUsers)
router.get('/resenas', getAllReseñas)
router.delete('/resenas/:id', deleteReseña)
router.get('/:id', getUserById)
router.post('/', createUser)
router.delete('/:id', deletedUser)
router.put('/:id', updateUser)




export default router
