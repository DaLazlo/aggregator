import { db } from "..";
import { users } from "../schema/schema";
import { eq, lt, gte, ne } from 'drizzle-orm';

export async function createUser(name: string) {
  const [result] = await db.insert(users).values({ name: name }).returning();
  return result;
}

export async function findUser(name: string) {
  const [result] = await db.select().from(users).where(eq(users.name, name));
  return result;
}

export async function findUserbyID(id: string) {
  const [result] = await db.select().from(users).where(eq(users.id, id));
  return result;
}

export async function deleteUsers() {
  const [result] = await db.delete(users).returning();
  return result;
}

export async function getUsers() {
  const results = await db.select().from(users);
  return results;
}