import { db } from "..";
import { users, feeds } from "../schema/schema";
import { eq, lt, gte, ne, sql  } from 'drizzle-orm';

export async function createFeed(name: string, url: string, user_id: string) {
  const [result] = await db.insert(feeds).values({ name: name, url: url, user_id: user_id }).returning();
  return result;
};

export async function findFeedbyURL(url: string) {
    const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
    return result;
}

export async function markFeedFetched(feed_id: string) {
    const [result] = await db.update(feeds)
            .set({
                last_fetched_at: new Date()
            })
            .where(eq(feeds.id, feed_id));
    return result;
}

export async function getNextFeedToFetch() {
    const [result] = await db.select().from(feeds).orderBy(sql`last_fetched_at ASC NULLS FIRST`);
    return result;
}

export async function getFeeds() {
  const results = await db.select().from(feeds);
  return results;
};