import { resolve } from "path";
import { parseFile } from "../utils";

function* getMatchIndexes(haystack: string) {
    let mid = Math.ceil(haystack.length / 2)
    while (mid > 0) {
        const matches = []
        const pattern = new RegExp(haystack.substring(0, mid), 'g')
        for (const match of haystack.matchAll(pattern)) {
            matches.push(match.index)
        }
        yield matches
        mid--
    }
}

function sumIdsInRange(range: Array<number>) {
    let sum = 0;
    for (let i = range[0]; i <= range[1]; ++i) {
        const str = `${i}`
        for (const submatches of getMatchIndexes(str)) {
            let invalid = submatches.length > 1

            const substrings = [];
            for (let j = 0; j < submatches.length; ++j) {
                const current = submatches[j]
                const next = submatches[j + 1]
                const substring = str.substring(current, next)
                substrings.push(substring)
            }

            for (let j = 0; j < substrings.length - 1; ++j) {
                const current = substrings[j]
                const next = substrings[j + 1]
                if (current !== next) {
                    invalid = false
                    break
                }
            }

            if (invalid) {
                // console.log('---------------------------------------------------')
                // console.log('%d has substrings ', i, substrings)
                // console.info('%d is invalid', i)
                // console.log('---------------------------------------------------')
                sum += i
                break;
            }
        }
    }
    return sum
}

function sumIdsInRanges(ranges: Array<Array<number>>) {
    let sum = 0
    for (const range of ranges) {
        sum += sumIdsInRange(range)
    }

    return sum
}

function run() {
    var file = resolve(__dirname, 'two.txt')
    var ranges = parseFile(file, (data) => data.split('\n').join('').split(',').map(range => range.split('-').map(value => Number.parseInt(value))))
    const sum = sumIdsInRanges(ranges)

    console.info("The sum is ", sum)
}

run()