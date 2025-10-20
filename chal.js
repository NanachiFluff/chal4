// opy paste this to your  VScode. Four Items only

// 👇👇👇👇👇👇👇👇

// #1
//Given an array of multiple values, write a function that returns the sum of its numbers.
//For example, findSum([1,2,3]) should return 6.

function findSum(arr) {
  // code here
    let sum = 0;
  for(let i=0; i<arr.length; i++){
    sum += arr[i];
  }
  return sum;
}

//Test Cases (4/4)
findSum([1,2,3]) //to return 6
findSum([1,3,5]) //to return 9
findSum([-1,2,-3]) //to return -2
findSum([-2,0,2]) //to return 0

// #2
// Given an array with multiple values, write a function that returns a new array with two elements. The first value in the new array should be the minimum value in the original array. The second value in the new array should be the maximum value in the original array.
// For example, findMinMax([1,3,5]) should return [1, 5]. Similarly, findMinMax([-1,-3,10]) should return [-3, 10].

function findMinMax(arr) {
  // code here
  let max = Math.max(...arr);
  let min = Math.min(...arr);
  return [min, max];
}

// Test Cases (4/4)
// findMinMax([1,3,5]) //to return [1,5]
// findMinMax([-1,3,5]) //to return [-1,5]
// findMinMax([-1,-3,-5])// to return [-5,-1]
// findMinMax([-1, -3, 10])// to return [-3,10]

// #3
// Given array of numbers, create function to replace last value with number of positive values.
// Example, countPositives([-1,1,1,1]) changes array to [-1,1,1,3] and returns it.

function countPositives(arr) {
  // code here
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            count++;
        }
    }
    arr[arr.length - 1] = count;
    return arr;
}

// Test Cases (3/3)
countPositives([-1,1,1,1]) //to return [-1,1,1,3]
countPositives([-1,-5,-5,10]) //to return [-1,-5,-5,1]
countPositives([1,2,3,2]) //to return [1,2,3,4]

// #4
// Given an array, write a function that prints values that are greater than its 2nd value in the array.
// For example, given [1,3,5,7,9,13], it should print/log 5, 7, 9, and 13. Assume that the array has at least 2 values. Have the function also return the sum of the numbers that were printed/logged.

function valGreaterThanSecond(arr) {
  // code here
    let secondValue = arr[1];
    let sum = 0;
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > secondValue) {
            console.log(arr[i]);
            sum += arr[i];
            result.push(arr[i]);
        }
    }
    return sum;
}

// Test Cases (5/5)
valGreaterThanSecond([1,3,5,7,9,13]) //to log 5 7 9 13
valGreaterThanSecond([1,3,5,7,9,13]) //to return 34
valGreaterThanSecond([1,3,-5,7,-9,13]) //to log 7 13
valGreaterThanSecond([1,5,3,7,0,19]) //to log 7 19
valGreaterThanSecond([1,5,3,7,0,19]) //to return 26