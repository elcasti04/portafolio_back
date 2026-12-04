import { Proyecto } from "../models/proyecto.model.js"

export const getAllProyectos = async (req, res) => {
    try {
        const proyectos = await Proyecto.findAll()

        if(!proyectos){
            return res.status(404).json({message: 'No se encontraron proyectos'})
        }

        res.status(200).json(proyectos)

    } catch (error) {
        console.error(error)
        res.status(500).json({message: 'Error al obtener los proyectos'})
    }
}

export const createProyect = async (req, res) => {
    try {
        const { nombre, descripcion, img, enlace, tipo } = req.body

        if(!nombre || !descripcion || !tipo){
            return res.status(400).json({message: 'Faltan datos para crear el proyecto'})
        }

        const newProyecto = await Proyecto.create({
            nombre,
            descripcion,
            img,
            enlace,
            tipo
        })

        res.status(201).json({message: 'Proyecto creado correctamente', proyecto: newProyecto})

    } catch (error) {
        console.error(error)
        res.status(500).json({message: 'Error al crear el proyecto'})
    }
}

export const updateProyect = async (re, res) => {
    try {
        const { id } = req.params

        const { nombre, descripcion, img, tipo } = req.body

        const proyecto = await Proyecto.findByPk(id)

        if(!proyecto){
            return res.status(404).json({message: 'No se encontró el proyecto'})
        }

        proyecto.nombre = nombre || proyecto.nombre
        proyecto.descripcion = descripcion || proyecto.descripcion
        proyecto.img = img || proyecto.img
        proyecto.tipo = tipo || proyecto.tipo

        await proyecto.save()

        res.status(200).json({message: 'Proyecto actualizado correctamente', proyecto})

    } catch (error) {
        console.error(error)
        res.status(500).json({message: 'Error al actualizar el proyecto'})
    }
}

export const deleteProyect = async (req, res) => {
    try {
        const { id } = req.params

        const proyecto = await Proyecto.findByPk(id)

        if(!proyecto){
            return res.status(404).json({message: 'No se encontró el proyecto'})
        }

        await proyecto.destroy()

        res.status(200).json({message: 'Proyecto eliminado correctamente'})
    } catch (error) {
        console.error(error)
        res.status(500).json({message: 'Error al eliminar el proyecto'})
    }
}