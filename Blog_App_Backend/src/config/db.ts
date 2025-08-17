import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Initialize Sequelize instance
const sequelize = new Sequelize({
  database: process.env.DB_NAME || "newblog1",
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  host: process.env.DB_HOST || "127.0.0.1",
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3302,
  dialect: (process.env.DB_DIALECT as any) || "mysql",
  logging: false, // optional: disable SQL logging
});

// Function to test the database connection
const connect = async (): Promise<void> => {
  console.log("DB User:", process.env.DB_USER);
  try {
    await sequelize.authenticate();
    console.log("ConnectionSuccessful");
  } catch (error) {
    console.error("ConnectionFailed", error);
  }
};

connect();

export default sequelize;
