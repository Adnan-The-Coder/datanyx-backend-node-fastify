import { FastifyInstance } from "fastify";
import {
  getUsersHandler,
  createUserHandler,
} from "./user.controller";

export default async function userRoutes(app: FastifyInstance) {
  app.get("/users", getUsersHandler);
  app.post("/users", createUserHandler);
}
