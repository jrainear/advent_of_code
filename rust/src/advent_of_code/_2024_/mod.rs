mod day_one;
mod day_two;

#[cfg(test)]
mod tests {
    #[test]
    fn day_one_passes() {
        assert_eq!(
            crate::advent_of_code::_2024_::day_one::run().unwrap(),
            11
        );
    }

    #[test]
    fn day_two_passes() {
        assert_eq!(
            crate::advent_of_code::_2024_::day_two::run().unwrap(),
            4
        );
    }
}
