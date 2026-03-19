
//import { XMLParser } from fast-xml-parser
//const { XMLParser, XMLBuilder, XMLValidator} = require("fast-xml-parser");
import { XMLParser } from "fast-xml-parser";
import { Config, readConfig, setUser } from './config.js';
import { createFeed, getFeeds } from './lib/db/queries/feeds.js';
import { feeds, users } from './lib/db/schema/schema.js';
import { findUser, findUserbyID } from './lib/db/queries/users.js';
import { createFeedFollow } from "./lib/db/queries/feed_follows.js";


export type Feed = typeof feeds.$inferSelect; // feeds is the table object in schema.ts
export type User = typeof users.$inferSelect;

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function handlerAddFeed(cmdName: string, user: User, ...args: string[]) {
    if (args[0] === undefined) {
        console.log("Enter feed name to add");
        process.exit(1);
    }
    if (args[1] === undefined) {
        console.log("Enter feed URL to add");
        process.exit(1);
    }
    const result = await addFeed(args[0], user, args[1]);
}

export async function handlerFeeds(cmdName: string, ...args: string[]) {
    const feeds = await getFeeds();
    for (const feed of feeds) {
        console.log("-------------------------");
        console.log(`${feed.name}`);
        console.log(`${feed.url}`);
        const user = await findUserbyID(feed.user_id);
        console.log(`${user.name}`)
    }
}

export async function addFeed(name: string, user: User, url: string) {
    const result = await createFeed(name, url, user.id);
    const f_result = await createFeedFollow(user.id, result.id);
}

export async function printFeed(feed: Feed, user: User) {
    console.log(feed.name);
    console.log(feed.url);
    console.log(user.name);
}

export async function fetchFeed(feedURL: string) {
    const response = await fetch(feedURL);
    if (! response.ok) {
        throw new Error('no response, something broke');
    }
    const body = await response.text();
    const parser = new XMLParser();
    const jObj = parser.parse(body);
    try {
        const final = jObj.rss.channel;
        try {
            const ctitle = final.title;
            const clink = final.link;
            const cdescription = final.description;
            let items = [];
            try {
                if (Array.isArray(final.item)) {
                    items = final.item;
                } else {
                    items = [ final.item ];
                }
            } catch (err){
                console.log('doesnt exist');
            }
            const my_items: RSSItem[] = [];
            for (const item of items) {
                try {
                    const ititle = item.title;
                    const ilink = item.link;
                    const idescription= item.description;
                    const pubDate = item.pubDate;
                    my_items.push(item);
                } catch (err) {
                    continue;
                }
            }
            return { channel: { title: ctitle, link: clink, description: cdescription, item: my_items }}
        } catch (err) {
            throw new Error('crappy channel, I quit');
        }
    } catch (err) {
        throw new Error('no channel, bugger off');
    }
}