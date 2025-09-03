import { Sequelize } from "sequelize";

const mysql_user = process.env.DB_USER
const mysql_password = process.env.DB_PASS
const mysql_host = process.env.DB_HOST
const mysql_port = process.env.DB_PORT
const mysql_database = process.env.DB_NAME

// mysql://user:password@host:port/dbname
export const sequelize = new Sequelize(
    `mysql://${mysql_user}:${mysql_password}@${mysql_host}:${mysql_port}/${mysql_database}`,
    {
        pool: {
            max: 10,
            min: 1,
            acquire: 30000,
            idle: 10000
            
        }, 
        logging: false
    }
)