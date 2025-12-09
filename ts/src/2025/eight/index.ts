import { resolve } from "path"
import { parseFile } from "../utils"

function getDistance(left: number[], right: number[]) {
    const x = Math.pow(Math.abs(left[0] - right[0]), 2)
    const y = Math.pow(Math.abs(left[1] - right[1]), 2)
    const z = Math.pow(Math.abs(left[2] - right[2]), 2)
    return Math.sqrt(x + y + z)
}

function getRoot(i: number, components: number[]) {
    let root = i
    let previous = i
    while (components[root] !== root) {
        root = components[root]
        components[previous] = components[root]
        previous = root
    }
    return root
}

function connect(left: number, right: number, components: number[], size: number[]) {
    const leftRoot = getRoot(left, components)
    const rightRoot = getRoot(right, components)

    if (leftRoot === rightRoot) return

    if (size[leftRoot] >= size[rightRoot]) {
        components[rightRoot] = components[leftRoot]
        size[leftRoot] += size[rightRoot]
    }
    else {
        components[leftRoot] = components[rightRoot]
        size[rightRoot] += size[leftRoot]
    }
}

function main() {
    const file = resolve(__dirname, 'data.txt')
    const boxes = parseFile(file, (data) => data.split('\n').map(line => line.split(',').map(value => Number.parseInt(value))))
    const components = Array.from(boxes, (_, i) => i)
    const size = Array.from(boxes, () => 1)

    const distances: number[][] = []
    for (let i = 0; i < boxes.length; ++i) {
        const left = boxes[i]
        for (let j = i + 1; j < boxes.length; ++j) {
            const right = boxes[j]
            const distance = getDistance(left, right)
            distances.push([i, j, distance])
        }
    }

    distances.sort((a, b) => a[2] <= b[2] ? -1 : 1)

    let i = -1;

    do {
        ++i
        const [left, right] = distances[i]
        connect(left, right, components, size)
    } while (!size.some(s => s === boxes.length))

    const [left, right] = distances[i]

    console.info(boxes[left][0] * boxes[right][0])
}

main()