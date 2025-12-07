import { resolve } from "path";
import { parseFile } from "../utils";

const operators = ['*', '+']

function main() {
    const file = resolve(__dirname, 'data.txt')
    const problems = parseFile(file, (data) => {
        const lines = data.split('\n').map(line => line.split(''))
        const max = Math.max(...lines.map(line => line.length))

        const p = []
        let temp = []
        let operator = null;
        for (let col = 0; col < max; ++col) {
            const num = []
            for (let row = 0; row < lines.length; ++row) {
                const raw = lines[row][col]
                if (raw === undefined) continue;
                else if (operators.includes(raw)) operator = raw
                else if (!!raw) num.push(raw)
            }

            if (num.some(n => n !== ' ')) {
                temp.push(Number.parseInt(num.join('').trim()))
            } else if (!!operator) {
                temp.push(operator)
                p.push(temp)
                temp = []
                operator = null
            }
        }

        temp.push(operator)
        p.push(temp)

        return p
    })

    // console.log(problems)

    let results = []
    for (let row = 0; row < problems.length; ++row) {
        let result = problems[row][0]
        const operator = problems[row][problems[row].length - 1]
        for (let col = 1; col < problems[row].length - 1; ++col) {
            switch (operator) {
                case '+':
                    result += problems[row][col]
                    break;
                case '*':
                    result *= problems[row][col]
            }
        }
        results.push(result)
    }

    const sum = results.reduce((prev, curr) => prev + curr, 0)
    console.info(sum)
}

main()