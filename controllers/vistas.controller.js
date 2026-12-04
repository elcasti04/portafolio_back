
import { Vistas } from "../models/vistas.model.js";

export const createVista = async (req, res) => {
    try {
        const {
            pagina,
            visitanteId,
            dispositivo,
            navegador,
            referencia
        } = req.body;

        if (!pagina || !visitanteId || !dispositivo || !navegador) {
            return res.status(400).json({
                message: "Faltan datos para registrar la visita"
            });
        }

        const vista = await Vistas.create({
            pagina,
            visitanteId,
            dispositivo,
            navegador,
            referencia: referencia || null
        });

        return res.status(201).json({
            message: "Visita registrada correctamente",
            vista
        });

    } catch (error) {
        console.error("Error al registrar visita:", error);

        return res.status(500).json({
            message: "Error al registrar la visita",
            error: error.message
        });
    }
};

export const getAllVistas = async (req, res) => {
    try {
        const vistas = await Vistas.findAll({
            order: [['createdAt', 'DESC']]
        });

        return res.status(200).json(vistas);

    } catch (error) {
        console.error("Error al consultar visitas:", error);

        return res.status(500).json({
            message: "Error al consultar las visitas",
            error: error.message
        });
    }
};
