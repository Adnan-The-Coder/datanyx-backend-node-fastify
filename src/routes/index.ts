import { FastifyInstance } from "fastify";
import userRoutes from "../modules/users/user.route";

export async function registerRoutes(app: FastifyInstance) {
  app.register(userRoutes, { prefix: "/api" });
}
