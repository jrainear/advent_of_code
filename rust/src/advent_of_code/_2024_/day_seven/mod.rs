use std::collections::{HashSet, VecDeque};

struct Thing {
    target: u32,
    operands: Vec<u32>,
}

pub fn run() -> Result<u32, std::io::Error> {
    let mut sum = 0u32;
    let mut map = include_str!("day_seven.txt")
        .lines()
        .map(|line| {
            let mut split = line.split(":");
            let target = split.next().unwrap().parse::<u32>().unwrap();
            let operands = split
                .next()
                .unwrap()
                .split(r"\s")
                .filter(|s| !s.is_empty())
                .map(|s| s.parse().unwrap())
                .collect::<Vec<u32>>();

            Thing {
                target: target,
                operands: operands
            }
        })
        .collect::<Vec<_>>();

    Ok(sum)
}
