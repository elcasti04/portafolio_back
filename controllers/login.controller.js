
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const Login = async (req, res) => {
    try {
        const { correo, contraseña } = req.body || {};

        if (typeof correo !== "string" || typeof contraseña !== "string" || !correo.trim() || !contraseña) {
            return res.status(400).json({
                message: "Correo y contraseña son obligatorios"
            });
        }

        const secret = process.env.JWT_SECRET;
        if (!secret || secret.length < 32) {
            return res.status(500).json({ message: "Autenticacion no disponible" });
        }

        const user = await User.scope(null).findOne({
            where: { correo: correo.trim().toLowerCase() },
            attributes: ["id", "nombre", "correo", "contraseña", "rol"]
        });

        if (!user) {
            return res.status(401).json({ message: "Credenciales incorrectas" });
        }

        const correctPassword = await bcrypt.compare(
            contraseña,
            user.contraseña
        );

        if (!correctPassword) {
            return res.status(401).json({
                message: "Credenciales incorrectas"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                correo: user.correo,
                rol: user.rol
            },
            secret,
            {
                expiresIn: "1d",
                algorithm: "HS256"
            }
        );

        return res.status(200).json({
            message: "Login exitoso",
            token,
            user: {
                id: user.id,
                nombre: user.nombre,
                correo: user.correo,
                rol: user.rol
            }
        });

    } catch (error) {
        console.error("Error en Login:", error);

        return res.status(500).json({
            message: "Error en el login",
        });
    }
};
