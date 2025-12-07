use std::collections::{HashSet, VecDeque};

fn turn_right(guard: &str) -> &str {
    match guard {
        "^" => ">",
        "<" => "^",
        ">" => "v",
        _ => "<",
    }
}

fn get_offset(
    (row, col): (usize, usize),
    guard: &str,
    map: &Vec<Vec<&str>>,
) -> Option<(usize, usize)> {
    match guard {
        "^" if row > 0 => Some((row - 1, col)),
        "<" if col > 0 => Some((row, col - 1)),
        ">" if col < map.len() - 1 => Some((row, col + 1)),
        "v" if row < map.len() - 1 => Some((row + 1, col)),
        _ => None,
    }
}

fn move_guard<'a>(
    guard: &'a str,
    (row, col): (usize, usize),
    map: &mut Vec<Vec<&str>>,
    visited: &mut HashSet<(usize, usize, usize, usize, &'a str)>,
) -> bool {
    let mut count = 0;
    let mut facing_guard = guard;
    let mut current_position = (row, col);
    while let Some((i, j)) = get_offset(current_position, facing_guard, map) {
        if map[i][j].eq("#") {
            facing_guard = turn_right(facing_guard);
            if visited.len() > 3
                && visited.contains(&(current_position.0, current_position.1, i, j, facing_guard))
            {
                return true;
            }

            visited.insert((current_position.0, current_position.1, i, j, facing_guard));
        } else {
            current_position = (i, j);
        }

        if count == 1000000 {
            return false;
        } else {
            count += 1;
        }
    }

    return false;
}

pub fn run() -> Result<u32, std::io::Error> {
    let mut sum = 0u32;
    let mut map = include_str!("day_six.txt")
        .lines()
        .map(|line| {
            line.split("")
                .filter(|s| !s.is_empty())
                .collect::<Vec<&str>>()
        })
        .collect::<Vec<_>>();

    // find the arrow
    // determine direction
    // move to obstacle, marking path along the way
    let mut guard = "*";
    let mut guard_position = (0, 0);
    let mut visited: HashSet<(usize, usize, usize, usize, &str)> = HashSet::new();
    for i in 0..map.len() {
        for j in 0..map[i].len() {
            if let Some(value) = match map[i][j] {
                "^" => Some("^"),
                "<" => Some("<"),
                ">" => Some(">"),
                "v" => Some("v"),
                _ => None,
            } {
                guard = value;
                guard_position = (i, j);
                break;
            }
        }

        if guard.ne("*") {
            break;
        }
    }

    for i in 0..map.len() {
        for j in 0..map[i].len() {
            if map[i][j].eq("#") || map[i][j].eq(guard) {
                continue;
            }

            let temp = map[i][j];
            map[i][j] = "#";
            if move_guard(guard, guard_position, &mut map, &mut visited) {
                sum += 1;
            }
            map[i][j] = temp;
            visited.clear();
        }
    }

    Ok(sum)
}
