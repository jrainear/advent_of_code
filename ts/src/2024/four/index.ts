import { readFileSync } from "fs";
import path from "path";

const up_left = [-1, -1]    //up left
const up_right = [-1, 1]    //up right
const down_left = [1, -1]   //down left
const down_right = [1, 1]   //down right

function is_valid_char(previous: string, current: string) {
    if (previous === "" && current === "A") return true
    if (previous === "A" && (current === "S" || current === "M")) return true
    if (previous === "S" && current === "M") return true
    if (previous === "M" && current === "S") return true
    return false
}

export function run() {
    const data = readFileSync(path.resolve(__dirname, "day_four.txt"), "utf-8")
    const matrix = data.split('\n').map(line => line.split(''))

    let sum = 0;
    for (let i = 0; i < matrix.length; ++i) {
        for (let j = 0; j < matrix[i].length; ++j) {
            let previous = "";
            let value = matrix[i][j];
            if (is_valid_char(previous, value)) {
                previous = value
                value = matrix[i + up_left[0]]?.[j + up_left[1]]
                if (is_valid_char(previous, value)) {
                    previous = value
                    value = matrix[i + down_right[0]]?.[j + down_right[1]]
                    if (is_valid_char(previous, value)) {
                        previous = matrix[i][j]
                        value = matrix[i + up_right[0]]?.[j + up_right[1]]
                        if (is_valid_char(previous, value)) {
                            previous = value
                            value = matrix[i + down_left[0]]?.[j + down_left[1]]
                            if (is_valid_char(previous, value)) {
                                sum++
                            }
                        }
                    }
                }
            }
        }
    }

    return sum
}
