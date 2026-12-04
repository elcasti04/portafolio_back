import { Certificado } from "../models/certificado.model.js";

export const getAllCertificados = async (req, res) => {
    try {
        const proyectos = await Certificado.findAll()

        if(!proyectos){
            return res.status(404).json({message: 'No se encontraron certificados'})
        }

        res.status(200).json(proyectos)
    } catch (error) {
        res.status(500).json({message: 'Error al obtener los certificados'})
    }
}

export const createCertificado = async (req, res) => {
    try {
        const { nombre, enlace } = req.body

        const proyecto = await Certificado.create({ nombre, enlace })

        if(!nombre || !enlace){
            return res.status(400).json({message: 'Faltan datos para crear el certificado'})
        }

        res.status(201).json({message: 'Certificado creado correctamente', proyecto})
    } catch (error) {
        res.status(500).json({message: 'Error al crear el certificado'})
    }
}

export const deleteCertificado = async (req, res) => {
    try {
        const { id } = req.params

        const proyecto = await Certificado.findByPk(id)

        if(!proyecto){
            return res.status(404).json({message: 'No se encontró el certificado'})
        }

        await proyecto.destroy()

        res.status(200).json({message: 'Certificado eliminado correctamente'})
    } catch (error) {
        res.status(500).json({message: 'Error al eliminar el certificado'})
    }
}