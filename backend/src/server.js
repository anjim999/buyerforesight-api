const app = require('./app');
const env = require('./config/env');
const { initDb } = require('./config/db');

const startServer = async () => {
  try {
    // Initialize DB connection and run migrations
    await initDb();

    // Start Express app
    app.listen(env.port, () => {
      console.log(`🚀 Server running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
