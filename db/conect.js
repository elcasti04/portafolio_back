import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(process.env.DATA_BASE_URL, {
    dialect: 'postgres',
    protocol: 'postgres',
})

export default sequelize;