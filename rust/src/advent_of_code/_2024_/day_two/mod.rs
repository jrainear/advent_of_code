fn is_safe(levels: &mut Vec<i32>) -> bool {
    let mut differences = Vec::<i32>::new();
    for i in 1..levels.len() {
        differences.push(levels[i - 1] - levels[i]);
    }

    let mut all_positive = true;
    let mut all_negative = true;
    let mut safe_distances = true;
    for i in 0..differences.len() {
        all_positive = all_positive && differences[i] > 0;
        all_negative = all_negative && differences[i] < 0;

        let abs_distance = differences[i].abs();
        safe_distances = safe_distances && 1 <= abs_distance && abs_distance <= 3;
    }

    (all_positive || all_negative) && safe_distances
}

pub fn run() -> Result<i32, std::io::Error> {
    let mut safe = 0;
    for report in include_str!("day_two.txt").lines() {
        let mut levels = report
            .split(' ')
            .map(|level| level.parse::<i32>().unwrap())
            .collect::<Vec<i32>>();

        for i in 0..levels.len() {
            let removed = levels.remove(i);
            let is_safe = is_safe(&mut levels);
            levels.insert(i, removed);

            if is_safe {
                safe += 1;
                break;
            }
        }
    }

    Ok(safe)
}
