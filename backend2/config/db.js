import "../../config/env.js";
import mysql from "mysql2/promise";
import { getEnv, getIntEnv } from "../../config/env.js";
import logger from "../../ressources/logger.js";

export const db = mysql.createPool({
  host: getEnv("DB_HOST", "localhost"),
  port: getIntEnv("DB_PORT", 3306),
  user: getEnv("DB_USER", "root"),
  password: getEnv("DB_PASSWORD"),
  database: getEnv("DB_NAME", "frontend_reservation"),
  waitForConnections: true,
  connectionLimit: 10
});

// Log de la connexion à la base de données
logger.info({ host: getEnv("DB_HOST", "localhost"), database: getEnv("DB_NAME", "frontend_reservation") }, 'Configuration base de données');
