import { db } from "..";
import { users, feeds, feed_follows } from "../schema/schema";
import { eq, lt, gte, ne, and } from 'drizzle-orm';


export async function createFeedFollow(user_id: string, feed_id: string) {
    try {
        const [result] = await db.insert(feed_follows).values({user_id: user_id, feed_id: feed_id}).returning({user_id: feed_follows.user_id, feed_id: feed_follows.feed_id});
    } catch (err) {
        console.log("follow already exists");
        process.exit(1);
    }
    const [ uname, fname ] = await db.select({ uname: users.name, fname: feeds.name}).from(feed_follows)
                    .innerJoin(users, eq(feed_follows.user_id, users.id))
                    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
                    .where(and(eq(feed_follows.user_id, user_id),eq(feed_follows.feed_id, feed_id)));
    return [ uname, fname ];
};

export async function deleteFeedFollow(user_id: string, feed_id: string) {
    const [result] = await db.delete(feed_follows).where(and(eq(feed_follows.feed_id, feed_id),eq(feed_follows.user_id, user_id)));
    return result;
}

export async function getFeedFollowsForUser(user_id: string) {
    //const result = await db.select( { feed_id: feed_follows.feed_id }).from(feed_follows).
    const result = await db.select({ uname: users.name, fname: feeds.name}).from(feed_follows)
                    .innerJoin(users, eq(feed_follows.user_id, users.id))
                    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
                    .where(eq(feed_follows.user_id, user_id));
    return result;
};
