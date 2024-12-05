use std::cmp::{max_by, min_by_key};

use regex::Regex;

fn get_sum(pattern: &Regex, slice: &str) -> i32 {
    pattern
        .captures_iter(slice)
        .map(|capture| {
            let left = capture["left"]
                .parse::<i32>()
                .expect("Could not parse left operand");

            let right = capture["right"]
                .parse::<i32>()
                .expect("Could not parse right operand");

            // println!("Multiply {} x {}", left, right);

            left * right
        })
        .fold(0, |acc, current| acc + current)
}

pub fn run() -> Result<i32, std::io::Error> {
    let mut sum = 0;
    let ops_pattern = Regex::new(r"mul\((?P<left>[0-9]{1,3}),(?P<right>[0-9]{1,3})\)")
        .expect("Unable to create regex pattern");

    let dont_pattern = Regex::new(r"don't\(\)").expect("Could not compile dont pattern");
    let do_pattern = Regex::new(r"do\(\)").expect("Could not compile do pattern");

    for line in include_str!("day_three.txt").lines() {
        let donts = dont_pattern
            .find_iter(line)
            .map(|found| found.start())
            .collect::<Vec<usize>>();

        let dos = do_pattern
            .find_iter(line)
            .map(|found| found.end())
            .collect::<Vec<usize>>();

        let mut dont_index = 0;
        let mut do_index = 0;
        let mut no_ops = vec![];
        while dont_index < donts.len() && do_index < dos.len() {
            let dont = donts[dont_index];
            let _do = dos[do_index];
            if dont > _do {
                do_index += 1;
            } else if dont < _do {
                no_ops.push((dont, _do));
                dont_index += 1;
            }

            while donts.get(dont_index).is_some_and(|dont| dont < &_do) {
                dont_index += 1;
            }
        }

        let mut parse_start = 0;
        for (dont, _do) in no_ops {
            println!("Parsing {} to {}", parse_start, dont);
            sum += get_sum(&ops_pattern, &line[parse_start..dont]);
            parse_start = _do;
        }

        let end = donts.last().unwrap();
        let min = std::cmp::min(*end, line.len());
        println!("Parsing {} to {}", parse_start, min);
        sum += get_sum(&ops_pattern, &line[parse_start..min])
    }

    Ok(sum)
}
