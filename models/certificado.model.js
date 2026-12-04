import sequelize from "../db/conect.js";
import { DataTypes } from "sequelize";

export const Certificado = sequelize.define('Certificado', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    enlace: {
        type: DataTypes.STRING,
        allowNull: false
    }
})