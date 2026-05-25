const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../../.env") });

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5005),
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5174",
  dbHost: process.env.DB_HOST || "127.0.0.1",
  dbPort: Number(process.env.DB_PORT || 3306),
  dbUser: process.env.DB_USER || "root",
  dbPassword: process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : "",
  dbName: process.env.DB_NAME || "chotabetasuresh_shanaya",
  dbSsl: process.env.DB_SSL === "true" || process.env.DB_SSL === "1" || false,
  dbConnectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 10),
  jwtSecret: process.env.JWT_SECRET || "change-me-seller-secret",
};

module.exports = {
  env,
};

