import { Config, readConfig, setUser } from './config.js';
import { feeds, users } from './lib/db/schema/schema.js';
import { findUser } from './lib/db/queries/users.js';

export type User = typeof users.$inferSelect;

export type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;

export type UserCommandHandler = (cmdName: string, user: User, ...args: string[]) => Promise<void>;

export type CommandsRegistry = Record<string, CommandHandler>;

export function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler): void {
    registry[cmdName] = handler;
}

export async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]) {
    await registry[cmdName](cmdName, ...args);
}

export type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
    return async (cmdName: string, ...args: string[]): Promise<void> => {
        const current_user = readConfig().currentUserName;
        if (! current_user) {
            throw new Error('Not logged in');
        }
        const user = await findUser(current_user);
        if (! user) {
            throw new Error(`User ${current_user} doesn't exist`);
        }
        const result = await handler(cmdName, user, ...args);
    }
}