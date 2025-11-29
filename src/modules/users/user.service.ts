import { db } from "../../db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

export const getUsers = () => db.select().from(users);

export const createUser = (data: { name: string; email: string }) =>
  db.insert(users).values({
    uuid: uuidv4(),
    full_name: data.name,
    email: data.email
  }).returning();

export const getUserById = (id: number) =>
  db.select().from(users).where(eq(users.id, id));
