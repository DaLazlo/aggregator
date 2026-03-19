import { Config, readConfig, setUser } from './config.js';
import { createUser, findUser } from './lib/db/queries/users.js';


export async function handlerLogin(cmdName: string, ...args: string[]) {
    if (args[0] === undefined) {
        console.log("Enter username to log in");
        process.exit(1);
    }
    const user = await findUser(args[0]);
    if (user === undefined) {
        console.log("User doesn't exist");
        process.exit(1);
    }
    setUser(args[0]);
    console.log(`User has been set to ${args[0]}`);
}