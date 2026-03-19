import { getPostsForUser } from './lib/db/queries/posts.js';

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
    if (args[0] === undefined) {
        const result = await browse(user.id);
    } else {
        const result = await browse(user.id, +args[0]);
    };
}

export async function browse(user_id: string, limit: number=2) {
    const posts = await getPostsForUser(user_id, limit)
    for (const post of posts) {
        console.log(post.posts);
    };
}