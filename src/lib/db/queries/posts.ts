import { db } from "..";
import { users, posts, feed_follows, feeds } from "../schema/schema";
import { eq, lt, gte, ne, desc } from 'drizzle-orm';

export async function createPost(title: string, url: string, description: string, published_at: Date, feed_id: string) {
    const [result] = await db.insert(posts).values({ title: title, url: url, description: description, published_at: published_at, feed_id: feed_id }).returning();
    return result;
}

export async function getPostsForUser(userId: string, limit: number) {
    const result = await db.select().from(posts)
            .innerJoin(feed_follows, eq(posts.feed_id, feed_follows.feed_id))
            .innerJoin(feeds, eq(posts.feed_id, feeds.id))
            .where(eq(feed_follows.user_id, userId))
            .orderBy(desc(posts.published_at))
            .limit(limit)
    return result;
}