mod day_one;
mod day_two;
mod day_three;
// mod day_four;
mod day_five;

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


    #[test]
    fn day_three_passes() {
        assert_eq!(
            crate::advent_of_code::_2024_::day_three::run().unwrap(),
            48
        );
    }

    // #[test]
    // fn day_four_passes() {
    //     assert_eq!(
    //         crate::advent_of_code::_2024_::day_four::run().unwrap(),
    //         48
    //     );
    // }

    #[test]
    fn day_five_passes() {
        assert_eq!(
            crate::advent_of_code::_2024_::day_five::run().unwrap(),
            123
        );
    }
}
