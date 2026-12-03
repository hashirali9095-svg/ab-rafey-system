import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { migrate, pool } from "./db.js";
import { redis, requestLogger } from "./middleware.js";
import routes from "./routes.js";

const app = express();
const port = Number(process.env.PORT || 4000);

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || false }));
app.use(express.json({ limit: "32kb" }));
app.use(requestLogger);
app.use(routes);

app.use((err, _req, res, _next) => {
  console.error(err.message);
  res.status(500).json({ error: "Internal server error" });
});

await migrate();
const server = app.listen(port, () => console.log(`API listening on ${port}`));
server.requestTimeout = 10000;

function shutdown() {
  server.close(async () => {
    await pool.end();
    if (redis) redis.disconnect();
    process.exit(0);
  });
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
