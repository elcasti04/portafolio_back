import { Reseña } from '../models/reseña.model.js'

export const getAllReseñas = async (req, res) => {
    const reseñas = await Reseña.findAll()

    if(!reseñas){
        return res.status(404).json({message: 'No se encontraron reseñas'})
    }

    res.status(200).json(reseñas)
}


export const getOneReseña = async (req, res) => {
    const { id } = req.params

    const reseña = await Reseña.findByPk(id)

    if(!reseña){
        return res.status(404).json({message: 'No se encontró la reseña'})
    }

    res.status(200).json(reseña)
}


export const createReseña = async (req, res) => {
    try {
        const { userName, cuerpo, calificacion } = req.body;

        if (!userName || !cuerpo || !calificacion) {
            return res.status(400).json({
                mensaje: "Faltan datos para crear la reseña"
            });
        }

        const nuevaReseña = await Reseña.create({
            userName,
            cuerpo,
            calificacion: Number(calificacion)
        });

        res.status(201).json({
            mensaje: "Reseña creada correctamente",
            reseña: nuevaReseña
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al crear la reseña",
            error: error.message
        });
    }
};


export const updateReseña = async (req, res) => {
    const { id } = req.params
    const { userName, cuerpo, calificacion } = req.body || {}

    const reseña = await Reseña.findByPk(id)

    if(!reseña){
        return res.status(404).json({message: 'No se encontró la reseña'})
    }

    if (calificacion !== undefined && (!Number.isInteger(calificacion) || calificacion < 1 || calificacion > 5)) {
        return res.status(400).json({ message: 'La calificación debe ser un entero entre 1 y 5' })
    }
    if (userName !== undefined && (typeof userName !== 'string' || !userName.trim())) {
        return res.status(400).json({ message: 'Nombre inválido' })
    }
    if (cuerpo !== undefined && (typeof cuerpo !== 'string' || !cuerpo.trim())) {
        return res.status(400).json({ message: 'Contenido inválido' })
    }

    await reseña.update({
        ...(userName !== undefined ? { userName } : {}),
        ...(cuerpo !== undefined ? { cuerpo } : {}),
        ...(calificacion !== undefined ? { calificacion } : {})
    })

    res.status(200).json(reseña)
}


export const deleteReseña = async (req, res) => {
    const { id } = req.params

    const reseña = await Reseña.findByPk(id)

    if(!reseña){
        return res.status(404).json({message: 'No se encontró la reseña'})
    }

    await reseña.destroy()

    res.status(200).json({message: 'Reseña eliminada correctamente'})
}