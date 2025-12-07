import { resolve } from "path";
import { parseFile } from "../utils";
import { collapseTextChangeRangesAcrossMultipleVersions } from "typescript";

const rowOffsets = [-1, 0, 1]
const colOffsets = [-1, 0, 1]

function isNeighbor(value?: string) {
    return value === '@'
}

function* getNeighborPositions(row: number, col: number, matrix: string[][]) {
    for (const rowOffset of rowOffsets) {
        for (const colOffset of colOffsets) {
            if (rowOffset === 0 && colOffset === 0) {
                continue
            }

            yield matrix[row + rowOffset]?.[col + colOffset]
        }
    }
}

function findRemove(matrix: string[][]) {
    let remove = null
    const rowLength = matrix.length;
    const colLength = matrix.length;
    for (let row = 0; row < rowLength; ++row) {
        for (let col = 0; col < colLength; ++col) {
            let neighbors = 0;
            if (matrix[row][col] === '@') {
                for (const neighbor of getNeighborPositions(row, col, matrix)) {
                    if (isNeighbor(neighbor)) {
                        neighbors++
                    }
                }

                if (neighbors < 4) {
                    // console.info('Row:%d\tCol:%d has %d neighbors and is liftable', row, col, neighbors)
                    remove = remove ?? {}
                    remove[row] = remove[row] ?? []
                    remove[row].push(col)
                }
            }
        }
    }

    return remove
}

function main() {
    const file = resolve(__dirname, 'data.txt')
    const matrix = parseFile(file, data => data.split('\n').flatMap(cols => cols.split(',').map(row => row.split(''))))

    let remove;
    let removed = 0;
    do {
        remove = findRemove(matrix)
        if (!!remove) {
            for (const row of Object.keys(remove)) {
                for (const col of remove[row]) {
                    matrix[row][col] = '.'
                    removed++
                }
            }
        }
    } while (remove !== null)

    console.info(removed)
}

main()