const { start } = require("./infrastructure/web/server");

(async () => {
  try {
    const server = await start();
    const shutdown = async () => {
      server.close(() => process.exit(0));
    };
    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Failed to start server", error);
    process.exit(1);
  }
})();
