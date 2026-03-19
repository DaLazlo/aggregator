import { Config, readConfig, setUser } from './config.js';
import { CommandsRegistry, registerCommand, runCommand, middlewareLoggedIn } from './commandhandler.js';
import { handlerLogin } from './login.js';
import { handlerRegister } from './register.js';
import { handlerReset } from './reset.js';
import { handlerUsers } from './users.js';
import { handlerAgg } from './aggregate.js';
import { handlerAddFeed, handlerFeeds } from './feed.js'
import { handlerFollow, handlerFollowing, handlerUnfollow } from './feedfollow.js';
import { handlerBrowse } from './posts.js';

async function main() {
  const cfg = readConfig();
  const register: CommandsRegistry = {};
  registerCommand(register, "login", handlerLogin);
  registerCommand(register, "register", handlerRegister);
  registerCommand(register, "reset", handlerReset);
  registerCommand(register, "users", handlerUsers);
  registerCommand(register, "agg", handlerAgg);
  registerCommand(register, "addfeed", middlewareLoggedIn(handlerAddFeed));
  registerCommand(register, "feeds", handlerFeeds);
  registerCommand(register, "follow", middlewareLoggedIn(handlerFollow));
  registerCommand(register, "following", middlewareLoggedIn(handlerFollowing));
  registerCommand(register, "unfollow", middlewareLoggedIn(handlerUnfollow));
  registerCommand(register, "browse", middlewareLoggedIn(handlerBrowse));

  const args = process.argv;
  const result = await runCommand(register, args[2], ...args.slice(3) );
  process.exit(0);
}

await main();
