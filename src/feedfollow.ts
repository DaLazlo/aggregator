
import { feeds, users, feed_follows } from './lib/db/schema/schema.js';
import { createFeedFollow, getFeedFollowsForUser, deleteFeedFollow } from './lib/db/queries/feed_follows.js';
import { findFeedbyURL } from './lib/db/queries/feeds.js';
import { findUser } from './lib/db/queries/users.js';
import { readConfig } from './config.js';

export type User = typeof users.$inferSelect;

export async function handlerFollow(cmdName: string, user: User, ...args: string[]) {
    if (args[0] === undefined) {
        console.log("Enter feed URL to follow");
        process.exit(1);
    }
    const result = await follow(args[0], user);
};

export async function follow(url: string, user: User) {
    const feed = await findFeedbyURL(url);
    const [result]  = await createFeedFollow(user.id, feed.id);
    console.log(result.uname);
    console.log(result.fname);
};

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
    if (args[0] === undefined) {
        console.log("Enter feed URL to unfollow");
        process.exit(1);
    }
    const result = await unfollow(args[0], user);
}

export async function unfollow(url: string, user: User) {
    const feed = await findFeedbyURL(url);
    const result = deleteFeedFollow(user.id, feed.id);
    return result;
}

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]) {
    const result = await following(user);
};

export async function following(user: User) {
    const results = await getFeedFollowsForUser(user.id);
    for (const result of results) {
        console.log("----------------------------------");
        console.log(result.uname);
        console.log(result.fname);
    }
}
