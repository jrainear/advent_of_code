import { resolve } from "path"
import { parseFile } from "../utils"

function main() {
    const file = resolve(__dirname, 'data.txt')
    const [fresh, ingredients] = parseFile(file, (data) => {
        const split = data.split('---')
        const f = split[0].split('\n').filter(line => !!line).map(line => line.split('-').map(value => Number.parseInt(value)))
        const i = split[1].split('\n').filter(line => !!line).map(value => Number.parseInt(value))
        return [f, i]
    })

    let freshCount = 0
    const sorted = fresh.sort((a, b) => a[0] <= b[0] ? -1 : 1)
    // console.info(sorted)
    for (let i = sorted.length - 1; i > -1; --i) {
        if (sorted[i - 1] && sorted[i][0] <= sorted[i - 1][1]) {
            sorted[i - 1][0] = Math.min(sorted[i - 1][0], sorted[i][0])
            sorted[i - 1][1] = Math.max(sorted[i - 1][1], sorted[i][1])
        } else {
            freshCount += sorted[i][1] - sorted[i][0] + 1
        }
    }

    // console.info(sorted)
    console.info(freshCount)
}

main()