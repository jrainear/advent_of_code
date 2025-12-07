import { readdirSync, readFileSync } from "fs";
import { fileURLToPath } from "url";

export function parseFile<T>(fileURLToPath: string, callback: (data: string) => T): T {
    const data = readFileSync(fileURLToPath, 'utf-8')
    return callback(data)
}
