import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import { UniqueConstraintError, ValidationError } from "sequelize";

export const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ['contraseña'] } })
        res.status(200).json(users)
    } catch (error) {
        console.error('Error al obtener los usuarios:', error)
        res.status(500).json({message: 'Error al obtener los usuarios'})
    }
}

export const getUserById = async (req, res) => {
    const { id } = req.params
    try {
        const user = await User.findByPk(id, { attributes: { exclude: ['contraseña'] } })
        if(!user){
            return res.status(404).json({message: 'Usuario no encontrado'})
        }
        res.status(200).json(user)
    } catch (error) {
        console.error('Error al obtener el usuario:', error)
        res.status(500).json({message: 'Error al obtener el usuario'})
    }
}

export const createUser = async (req, res) => {
    const { nombre, correo, contraseña, rol } = req.body || {}
    try {
        if(!validUserInput(nombre, correo, contraseña)){
            return res.status(400).json({
                message: 'Nombre, correo y contraseña de al menos 8 caracteres son obligatorios'
            })
        }
        if (rol !== undefined && !['user', 'admin'].includes(rol)) {
            return res.status(400).json({ message: 'Rol inválido' })
        }
        const hashedPassword = await bcrypt.hash(contraseña, 12)
        const newUser = await User.create({
            nombre: nombre.trim(),
            correo: correo.trim().toLowerCase(),
            contraseña: hashedPassword,
            ...(rol ? { rol } : {})
        })
        res.status(201).json(newUser)
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).json({ message: 'El correo ya está registrado' })
        }
        if (error instanceof ValidationError) {
            return res.status(400).json({ message: 'Datos de usuario inválidos' })
        }
        console.error('Error al crear el usuario:', error)
        res.status(500).json({message: 'Error al crear el usuario'})
    }
}

export const registerUser = async (req, res) => {
    req.body = { ...(req.body || {}), rol: 'user' }
    return createUser(req, res)
}

export const getProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id)
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' })
        }
        return res.status(200).json(user)
    } catch (error) {
        console.error('Error al obtener el perfil:', error)
        return res.status(500).json({ message: 'Error al obtener el perfil' })
    }
}

export const deletedUser = async (req, res) => {
    const { id } = req.params
    try {
        const user = await User.findByPk(id)
        if(!user){
            return res.status(404).json({message: 'Usuario no encontrado'})
        }
        await user.destroy()
        res.status(200).json({message: 'Usuario eliminado correctamente'})
    } catch (error) {
        console.error('Error al eliminar el usuario:', error)
        res.status(500).json({message: 'Error al eliminar el usuario'})
    }
}

export const updateUser = async (req, res) => {
    const { id } = req.params
    const { nombre, correo, contraseña, rol } = req.body || {}
    try {
        const user = await User.findByPk(id)
        if(!user){
            return res.status(404).json({message: 'Usuario no encontrado'})
        }
        if (nombre !== undefined && (typeof nombre !== 'string' || !nombre.trim())) {
            return res.status(400).json({ message: 'Nombre inválido' })
        }
        if (correo !== undefined && (typeof correo !== 'string' || !correo.trim())) {
            return res.status(400).json({ message: 'Correo inválido' })
        }
        if (contraseña !== undefined && (typeof contraseña !== 'string' || contraseña.length < 8)) {
            return res.status(400).json({ message: 'La contraseña debe tener al menos 8 caracteres' })
        }
        if (rol !== undefined && !['user', 'admin'].includes(rol)) {
            return res.status(400).json({ message: 'Rol inválido' })
        }
        await user.update({
            ...(nombre !== undefined ? { nombre: nombre.trim() } : {}),
            ...(correo !== undefined ? { correo: correo.trim().toLowerCase() } : {}),
            ...(contraseña !== undefined ? { contraseña: await bcrypt.hash(contraseña, 12) } : {}),
            ...(rol !== undefined ? { rol } : {})
        })
        res.status(200).json(user)
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).json({ message: 'El correo ya está registrado' })
        }
        if (error instanceof ValidationError) {
            return res.status(400).json({ message: 'Datos de usuario inválidos' })
        }
        console.error('Error al actualizar el usuario:', error)
        res.status(500).json({message: 'Error al actualizar el usuario'})
    }
}

function validUserInput(nombre, correo, contraseña) {
    return typeof nombre === 'string' && nombre.trim()
        && typeof correo === 'string' && correo.trim()
        && typeof contraseña === 'string' && contraseña.length >= 8
}



