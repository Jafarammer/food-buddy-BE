import web from "./app/web.js";
import { PORT } from "../src/utils/env.js";
import { logging } from "./app/logging.js";
import { connectDB } from "./app/db.js";

async function start() {
  try {
    await connectDB();

    web.listen(PORT, "0.0.0.0", () => {
      logging.info(`Server running on http://0.0.0.0:${PORT}`);
    });
  } catch (error) {
    logging.error(`Server startup failed: ${error.message}`);
    process.exit(1);
  }
}

start();
