// use ndarray::Array;

// fn is_final(current: &str) -> bool {
//     current.eq("S")
// }

// fn is_next_char(previous: &str, current: &str) -> bool {
//     match (previous, current) {
//         ("X", "M") => true,
//         ("M", "A") => true,
//         ("A", "S") => true,
//         _ => false,
//     }
// }

// fn find(
//     previous_char: &str,
//     location: &(isize, isize),
//     direction: &(isize, isize),
//     matrix: &Array<Array<&str, _>, _>
// ) -> u32 {
//     let mut sum = 0;
//     let row = Array<&str>::

//     // if let Some(row) = matrix.get(location.1) {
//     //     if let Some(ref value) = row.get(location.0) {
//     //         if is_next_char(previous_char, value) && is_final(value) {
//     //             sum += 1;
//     //         } else if is_next_char(previous_char, value) {
//     //             let next_location: (usize, usize) = (
//     //                 location.0 + direction.0.try_into().unwrap(),
//     //                 location.1 + direction.1.try_into().unwrap(),
//     //             );
//     //             sum += find(value, &next_location, direction, matrix)
//     //         } else {
//     //             return sum;
//     //         }
//     //     }
//     // }

//     sum
// }

// pub fn run() -> Result<i32, std::io::Error> {
//     //(horizontal, vertical)
//     let directions: Vec<(isize, isize)> = vec![
//         (0, -1),  //up
//         (0, 1),   //down
//         (-1, 0),  //left
//         (1, 0),   //right
//         (-1, -1), //up left
//         (1, -1),  //up right
//         (-1, 1),  //down left
//         (1, 1),   //down right
//     ];

//     let matrix = include_str!("day_four.txt")
//         .lines()
//         .map(|line| line.split("").collect::<Array<&str, _>>())
//         .collect::<Array<Array<&str, _>, _>>();

//     let mut sum = 0;
//     for i in 0..matrix.len() {
//         for j in 0..matrix[i].len() {
//             for direction in &directions {
//                 let location = (i.try_into().unwrap(), j.try_into().unwrap());
//                 sum += find(&"", &location, &direction, &matrix);
//             }
//         }
//     }

//     Ok(1)
// }
