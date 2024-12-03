use std::collections::BTreeMap;

pub fn run() -> Result<i32, std::io::Error> {
    let mut left = Vec::new();
    let mut occurrence = BTreeMap::<&str, i32>::new();
    for line in include_str!("day_one.txt").lines() {
        let mut split = line.split(',');
        let left_value = split.next().unwrap();
        left.push(left_value);

        let right_value = split.next().unwrap();
        let count = occurrence.entry(right_value).or_insert(0);
        *count += 1;
    }

    let sum = left.iter().fold(0, |acc, &x| {
        acc + (x.parse::<i32>().unwrap() * occurrence.get(x).unwrap_or(&0))
    });

    Ok(sum)
}
