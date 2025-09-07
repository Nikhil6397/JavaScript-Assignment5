// Q3. Calculate the sum of all the numbers in the following array

// var numbersArray = [1,13,22,123,49]


function arrayElementsSum(numbersArray) {
    let sum = 0;
    for (let ele of numbersArray) {
        sum += ele;
    }
    return sum;
}

let numbersArray = [1, 13, 22, 123, 49];
console.log(arrayElementsSum(numbersArray));