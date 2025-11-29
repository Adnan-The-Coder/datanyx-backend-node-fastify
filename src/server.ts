import Fastify from "fastify";
import dotenv from "dotenv";
import { registerRoutes } from "./routes";

dotenv.config();

async function startServer() {
  const app = Fastify({ logger: true });

  await registerRoutes(app);

  const port = Number(process.env.PORT) || 3000;

  try {
    await app.listen({ port });
    console.log(`Server running at http://localhost:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

startServer();
