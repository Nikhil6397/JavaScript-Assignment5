// Q1. Write a JavaScript program to construct the     following pattern, using a nested for loop.
//       * 
//       * * 
//       * * *  
//       * * * *
//       * * * * *


function printTriangle() {
    for (let i = 1; i <= 6; i++) {
        let row = "";
        for (let j = 1; j <= i; j++) {
            row = row + "* "
        }
        console.log(row);
    }
}

printTriangle();