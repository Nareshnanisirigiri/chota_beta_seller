const { app } = require("./src/app");
const { env } = require("./src/config/env");
const { testConnection } = require("./src/config/database");

async function startServer() {
  try {
    const connection = await testConnection();
    console.log(`Connected to MySQL database: ${connection.db}`);
    
    app.listen(env.port, () => {
      console.log(`Seller Console API Server running on port ${env.port}`);
    });
  } catch (error) {
    console.error(
      `Failed to start server: ${error.message}. ` +
        `Check MySQL at ${env.dbHost}:${env.dbPort} and database "${env.dbName}".`
    );
    process.exit(1);
  }
}

startServer();
