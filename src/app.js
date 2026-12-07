import express from 'express'
import userRouter from '../routes/user.routes.js'
import reseñasRouter from '../routes/reseñas.routes.js'
import loginRouth from '../routes/auth.routes.js'
import proyectRouter from '../routes/proyecto.routes.js'
import certificateRouter from '../routes/certificados.routes.js'
import visitasRouter from '../routes/vistas.routes.js'

import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

const app = express()

app.use(helmet())
app.use(express.json())
app.use(morgan('dev'))

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'https://portafolio-andres-castro.netlify.app', 'https://portafolioadmin.netlify.app/']
}))

app.use('/usuario', userRouter)
app.use('/login', loginRouth)
app.use('/opiniones', reseñasRouter)
app.use('/proyectos', proyectRouter)
app.use('/certificados', certificateRouter)
app.use('/vistas', visitasRouter)

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }))

// app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada' }))

app.use((error, req, res, next) => {
    console.error('Error en la solicitud:', error)
    if (res.headersSent) {
        return next(error)
    }
    return res.status(error.status || 500).json({
        message: error.status && error.status < 500 ? error.message : 'Error interno del servidor'
    })
})

export default app