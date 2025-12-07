import { readdir, readFileSync } from "fs";
import { parse, resolve } from "path";

function readData() {
    const file = resolve(__dirname, 'one.txt')
    const data = readFileSync(file, 'utf-8')
    return data
}

function parseData(raw: string): Array<[string, number]> {
    return raw.split('\n').map(str => [str.substring(0, 1), Number.parseInt(str.substring(1))])
}

function moveRight(distance: number, position: number, count: number) {
    const shift = position + distance;
    let tally = count;

    if (shift > 100) {
        console.log("Move Right Past Zero - Current: %d, Next: %d", position, shift)
        tally += 1
    }

    if (shift > 99) return moveRight(position + distance - 100, 0, tally)
    else return [position + distance, tally]
}

function moveLeft(distance: number, position: number, count: number) {
    const shift = position - distance
    let tally = count;

    if (position > 0 && shift < 0) {
        console.log("Move Left Past Zero - Current: %d, Next: %d", position, shift)
        tally += 1
    }

    if (shift < 0) return moveLeft(Math.abs(shift) - 1, 99, tally)
    return [shift, tally]
}

function move(dir: string, distance: number, position: number, count: number) {
    switch (dir) {
        case 'R':
            return moveRight(distance, position, count)
        default:
            return moveLeft(distance, position, count)
    }
}

function run() {
    const data = readData();
    const parsed = parseData(data)

    let current = 50;
    let count = 0;
    for (const instr of parsed) {
        [current, count] = move(instr[0], instr[1], current, count)
        if (current === 0) count += 1;
        console.info("Turn position: %d\tCount: %d", current, count)
    }

    console.info('Count is', count)
}

run()

