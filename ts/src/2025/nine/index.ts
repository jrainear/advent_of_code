import { resolve } from "path";
import { parseFile } from "../utils";

function getBox(a: number[], b: number[]) {
    const minRow = Math.min(a[0], b[0])
    const maxRow = Math.max(a[0], b[0])
    const minCol = Math.min(a[1], b[1])
    const maxCol = Math.max(a[1], b[1])
    return [
        [minRow, minCol],//topLeft
        [maxRow, maxCol],//bottomRight
    ]
}

function outOfBounds(a: number[], rowBounds: { [key: string]: number }[], colBounds: { [key: string]: number }[]) {
    const row = a[0]
    const col = a[1]
    const { minCol, maxCol } = rowBounds[row]
    const { minRow, maxRow } = colBounds[col]
    const isRowValid = minRow != Number.MAX_SAFE_INTEGER && minRow <= row && row <= maxRow
    const isColValid = minCol != Number.MAX_SAFE_INTEGER && minCol <= col && col <= maxCol
    if (!isRowValid || !isColValid) return true

    return false
}

function main() {
    const file = resolve(__dirname, 'data.txt')
    const corners = parseFile(file, data => data.split('\n').map(line => line.split(',').reverse().map(value => Number.parseInt(value))))
    const rowLen = Math.max(...corners.map(corner => corner[0])) + 1
    const colLen = Math.max(...corners.map(corner => corner[1])) + 1

    const rowBounds = Array.from({ length: rowLen }, () => ({ minCol: Number.MAX_SAFE_INTEGER, maxCol: Number.MIN_SAFE_INTEGER }))
    const colBounds = Array.from({ length: colLen }, () => ({ minRow: Number.MAX_SAFE_INTEGER, maxRow: Number.MIN_SAFE_INTEGER }))

    console.info('the bounds of the array %d x %d', colLen, rowLen)

    console.info("setting corners...")
    for (const corner of corners) {
        const row = corner[0]
        const { minCol, maxCol } = rowBounds[row]
        rowBounds[row].minCol = Math.min(minCol, corner[1])
        rowBounds[row].maxCol = Math.max(maxCol, corner[1])

        const col = corner[1]
        const { minRow, maxRow } = colBounds[col]
        colBounds[col].minRow = Math.min(minRow, corner[0])
        colBounds[col].maxRow = Math.max(maxRow, corner[0])
    }

    console.info('finding col bounds')
    for (let row = 0; row < rowLen; ++row) {
        const { minCol, maxCol } = rowBounds[row]
        if (minCol === Number.MAX_SAFE_INTEGER) {
            continue
        }

        for (let col = 0; col < colLen; ++col) {
            if (minCol <= col && col <= maxCol) {
                const { minRow, maxRow } = colBounds[col]
                colBounds[col].minRow = Math.min(minRow, row)
                colBounds[col].maxRow = Math.max(maxRow, row)
            }
        }
    }

    console.info('finding row bounds')
    for (let col = 0; col < colLen; ++col) {
        const { minRow, maxRow } = colBounds[col]
        if (minRow === Number.MAX_SAFE_INTEGER) {
            continue
        }

        for (let row = 0; row < rowLen; ++row) {
            if (minRow <= row && row <= maxRow) {
                const { minCol, maxCol } = rowBounds[row]
                rowBounds[row].minCol = Math.min(minCol, col)
                rowBounds[row].maxCol = Math.max(maxCol, col)
            }
        }
    }

    console.info('finding max size')
    let maxSize = Number.MIN_SAFE_INTEGER
    for (let i = 0; i < corners.length; ++i) {
        const a = corners[i]
        if (outOfBounds(a, rowBounds, colBounds)) continue
        for (let j = i + 1; j < corners.length; ++j) {
            const b = corners[j]
            if (outOfBounds(b, rowBounds, colBounds)) continue

            const [topLeft, bottomRight] = getBox(a, b)
            for (let row = topLeft[0]; row <= bottomRight[0]; ++row) {
                for (let col = topLeft[1]; col <= bottomRight[1]; ++col) {
                    if (outOfBounds([row, col], rowBounds, colBounds)) continue
                }
            }

            const rowDif = Math.abs(a[0] - b[0]) + 1
            const colDiff = Math.abs(a[1] - b[1]) + 1
            maxSize = Math.max(maxSize, rowDif * colDiff)
        }
    }

    console.log(maxSize)
}

main()