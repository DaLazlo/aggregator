import { Config, readConfig, setUser } from './config.js';
import { createUser, findUser } from './lib/db/queries/users.js';


export async function handlerRegister(cmdName: string, ...args: string[]) {
    if (args[0] === undefined) {
        console.log("Enter username to register");
        process.exit(1);
    }
    try {
        const user = await findUser(args[0]);
        if (user !== undefined) {
            console.log("User already exists");
            process.exit(1);
        }
        await createUser(args[0]);
        setUser(args[0]);
        console.log(`User has been registered: ${args[0]}`);
    } catch (err) {
        console.log(err);
    }
}