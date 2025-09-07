// Q4.Get the sum of two arrays…actually the sum of all their elements.
// P.S. Each array includes only integer numbers. Output is a number too.

// let arr_1 = [3, 5, 22, 5,  7,  2,  45, 75, 89, 21, 2]; 
// let arr_2 = [9, 2, 42, 55, 71, 22, 4,  5,  90, 25, 26]; // 

//  Example output: 
//  276 + 351 = 627

function Sum(arr_1, arr_2) {
    let sum = 0;
    for (let ele of arr_1) {
        sum += ele;
    }
    for (let ele of arr_2) {
        sum += ele;
    }
    return sum;
}

let arr_1 = [3, 5, 22, 5, 7, 2, 45, 75, 89, 21, 2];
let arr_2 = [9, 2, 42, 55, 71, 22, 4, 5, 90, 25, 26];

console.log(Sum(arr_1, arr_2))