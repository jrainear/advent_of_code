import { readFileSync } from "fs"
import path from "path"

const getData = () => {
    const left = []
    const right = []
    const file = readFileSync(path.resolve(__dirname, 'one.txt'), 'utf-8')
    file.split('\n').map(line => {
        const [leftNo, rightNo] = line.split(',')
        left.push(Number.parseInt(leftNo))
        right.push(Number.parseInt(rightNo))
    })

    left.sort((a, b) => a < b ? -1 : 1)
    right.sort((a, b) => a < b ? -1 : 1)

    return { left, right }
}

export const run = () => {
    const { left, right } = getData()
    const thing = left.reduce((prev, curr, index) => {
        return prev + Math.abs(curr - right[index])
    }, 0)
    return thing
}