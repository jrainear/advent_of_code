use std::{
    collections::{BTreeMap, HashSet},
    vec,
};

fn order(updates: &mut Vec<&str>, rules: &BTreeMap<&str, HashSet<&str>>) -> bool {
    let mut is_ordered = true;
    let rule_stub = HashSet::new();
    for i in (1..updates.len()).rev() {
        let mut child = updates[i];
        let mut child_rules = rules.get(child).unwrap_or(&rule_stub);
        for j in (0..i).rev() {
            let mut parent = updates[j];
            if child_rules.contains(parent) {
                is_ordered = false;

                let mut parent_index = j;
                let mut child_index = i;
                while child_rules.contains(parent) {
                    updates.swap(parent_index, child_index);
                    parent_index = child_index;
                    child_index = match parent_index {
                        index if index < updates.len() - 1 => index + 1,
                        index => index,
                    };
                    parent = updates[parent_index];
                    child = updates[child_index];
                    child_rules = rules.get(child).unwrap_or(&rule_stub);
                }

                break;
            }
        }
    }

    is_ordered
}

pub fn run() -> Result<u32, std::io::Error> {
    let mut rules = BTreeMap::<&str, HashSet<&str>>::new();
    let mut sum = 0u32;

    include_str!("day_five_rules.txt").lines().for_each(|line| {
        let mut values = line.split("|");
        let parent = values.next().unwrap();
        let child = values.next().unwrap();
        rules
            .entry(parent)
            .and_modify(|list| {
                list.insert(child);
            })
            .or_insert(HashSet::from([child]));
    });

    let mut ordered = vec![];
    include_str!("day_five_updates.txt")
        .lines()
        .for_each(|line| {
            let mut updates = line.split(",").collect::<Vec<&str>>();
            let is_ordered = order(&mut updates, &rules);

            if !is_ordered {
                ordered.push(updates);
            }
        });

    for ref mut updates in ordered {
        order(updates, &rules);
        sum += updates[updates.len() / 2].parse::<u32>().unwrap();
    }

    Ok(sum)
}
