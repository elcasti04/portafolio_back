import app from "./app.js";
import sequelize from "../db/conect.js";
import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";
import { Vistas } from "../models/vistas.model.js";

const PORT = process.env.PORT || 4000

const isBcryptHash = (value) => /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(value)

const migrateLegacyPasswords = async () => {
    const users = await User.scope(null).findAll({
        attributes: ['id', 'contraseña']
    })
    let migrated = 0

    for (const user of users) {
        if (!isBcryptHash(user.contraseña)) {
            await user.update({ contraseña: await bcrypt.hash(user.contraseña, 12) })
            migrated += 1
        }
    }

    if (migrated > 0) {
        console.log(`Se migraron ${migrated} contraseñas almacenadas en texto plano.`)
    }
}

const serverInit = async () => {
    console.log('Iniciando servidor.........')
    try {
        if (!process.env.DATA_BASE_URL) {
            throw new Error('Falta configurar DATA_BASE_URL')
        }
        if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
            throw new Error('JWT_SECRET debe tener al menos 32 caracteres')
        }

        console.log('Conectando a la base de Datos.....')
        await sequelize.authenticate()
        await sequelize.sync({ alter: true })
        await migrateLegacyPasswords()
        console.log('Base de Datos lista "ok" ')
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error('No se pudo iniciar el servidor:', error.message)
        process.exit(1)
    }

}

serverInit()