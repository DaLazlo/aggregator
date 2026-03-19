import { getUsers } from './lib/db/queries/users.js';
import { Config, readConfig, setUser } from './config.js';

export async function handlerUsers(cmdName: string, ...args: string[]) {
    const config = readConfig().currentUserName;
    const users = await getUsers();
    for (const user of users) {
        if (user.name === config) {
            console.log(`* ${user.name} (current)`)
        } else {
            console.log(`* ${user.name}`);
        }
    }
}