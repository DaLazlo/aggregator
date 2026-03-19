import fs from "fs";
import os from "os";
import path from "path";

export type Config = {
    dbUrl: string;
    currentUserName: string;
}

export function setUser(userName: string) {
    const current = readConfig();
    writeConfig( { dbUrl: current.dbUrl, currentUserName: userName});
}

export function readConfig(): Config {
    return validateConfig(JSON.parse(fs.readFileSync(getConfigFilePath(), 'utf-8')));
}

function getConfigFilePath(): string {
    return `${os.homedir}/.gatorconfig.json`
}

function writeConfig(cfg: Config): void {
    fs.writeFileSync(getConfigFilePath(), JSON.stringify( { db_url: cfg.dbUrl, current_user_name: cfg.currentUserName }));
}

function validateConfig(rawConfig: any): Config {
    //console.log(rawConfig);
    try {
        return { dbUrl: rawConfig.db_url, currentUserName: rawConfig.current_user_name };
    } catch (err) {
        console.log("Config format error");
        return { dbUrl: "", currentUserName: "" };
    }
}