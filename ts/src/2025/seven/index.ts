import { resolve } from "path";
import { parseFile } from "../utils";

function traverse(row: number, col: number, diagram: string[][], memo: { [row: number]: { [col: number]: number } }) {
    memo[row] = memo[row] ?? {}
    memo[row][col] = memo[row][col] ?? 0

    if (memo[row][col] > 0) return memo[row][col]

    const value = diagram[row]?.[col]
    switch (value) {
        case '.':
            if (diagram[row + 1]?.[col] === undefined) return 1
            memo[row][col] += traverse(row + 1, col, diagram, memo)
            break;
        case '^':
            memo[row][col] += traverse(row, col - 1, diagram, memo)
            memo[row][col] += traverse(row, col + 1, diagram, memo)
            break;
    }

    return memo[row][col]
}

function main() {
    const file = resolve(__dirname, 'data.txt')
    const diagram = parseFile(file, (data) => data.split('\n').map(line => line.split('')))

    const start = diagram[0].findIndex(value => value === 'S')
    const memo = { 0: { [start]: 0 } }
    memo[0][start] += traverse(1, start, diagram, memo)
    console.info(memo[0][start])
}

main()