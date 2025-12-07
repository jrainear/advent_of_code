import { resolve } from "path";
import { parseFile } from "../utils";

function* findJoltage(bank: number[][]) {
    for (const batteries of bank) {
        const joltage = []
        const significant = 12
        while (joltage.length < significant) {
            const start = (joltage[joltage.length - 1] ?? -1) + 1
            const end = batteries.length - significant + joltage.length

            let max = Number.MIN_SAFE_INTEGER
            let maxIndex = -1
            for (let i = start; i <= end; ++i) {
                if (batteries[i] > max) {
                    max = batteries[i]
                    maxIndex = i
                }
            }

            if (maxIndex > -1) {
                joltage.push(maxIndex)
            }
        }

        const value = Number.parseInt(joltage.map(j => batteries[j]).join(''))

        // console.log('-----------------------')
        // console.log(batteries)
        // console.log(value)
        // console.log('-----------------------')

        yield value
    }
}

function main() {
    const file = resolve(__dirname, 'three.txt')
    const batteries = parseFile(file, (data) => data.split('\n').filter(line => !!line).map(line => line.split('').map(value => Number.parseInt(value))))

    let sum = 0
    for (const joltage of findJoltage(batteries)) {
        sum += joltage
    }

    console.log(sum)
}

main()