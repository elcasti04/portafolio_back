import sequelize from "../db/conect.js";
import { DataTypes } from "sequelize";

export const Vistas = sequelize.define('Vistas', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    pagina: {
        type: DataTypes.STRING,
        allowNull: false
    },
    visitanteId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    dispositivo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    referencia: {
        type: DataTypes.STRING,
        allowNull: true
    },

})