
import { fetchFeed } from './feed.js';
import { getNextFeedToFetch, markFeedFetched } from './lib/db/queries/feeds.js';
import { createPost, getPostsForUser } from './lib/db/queries/posts.js';


export async function handlerAgg(cmdName: string, ...args: string[]) {
    if (args[0] === undefined) {
        console.log("Enter interval to use");
        process.exit(1);
    }
    const result = await agg(args[0])
}

export async function agg(time_between: string) {
    let timer = 30000;
    switch (time_between) {
        case '1m':
            timer = 60000;
            break;
        case '1h':
            timer = 3600000;
            break;
        default: 
            timer = 60000;
    }
    console.log(`Running with interval ${timer}`);
    scrapeFeeds().catch(() => { console.log("broken..."); });

    const interval = setInterval(() => {
        console.log("whee");
        scrapeFeeds().catch(() => { console.log("broken..."); });
    }, timer);

    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
            console.log("Shutting down");
            clearInterval(interval);
            resolve();
        });
    });
}

export async function scrapeFeeds() {
    const next_feed = await getNextFeedToFetch();
    const result = await markFeedFetched((next_feed).id);
    const feed_results = await fetchFeed((next_feed).url);
    
    for (const item of feed_results.channel.item) {
        const pub = new Date(item.pubDate);
        const result = await createPost(item.title, item.link, item.description, pub, next_feed.id);
        console.log(item.title);
    }
}
