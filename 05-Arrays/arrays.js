/*                                                             ============== All The Best ===================                                                          */








/*
========================================================================================
1. Create an array of 5 fruits. Print the first item, the last item and the length. 
========================================================================================
*/
let fruitsName = ["orange","grapes","mango","banana","pineapple"];
console.log(`First Item:- ${fruitsName[0]}`);
console.log(`Last Item:- ${fruitsName[4]}`);
console.log(`Array length:- ${fruitsName.length}`);









/*
======================================================================================================
2. Predict the final array after push, pop, shift and unshift are applied one after another.
======================================================================================================
*/
let arr = [1, 2, 3, 4, 5, 6, 7];

arr.push(9);
arr.pop();
arr.shift();
arr.unshift(0);
console.log(arr);








/*
======================================================
3.Remove 2 elements starting at index 1 using 
splice.
======================================================
*/
let marks = [10, 20, 30, 40, 50];

marks.splice(1,2);
console.log(marks);








/*
====================================================================
4. Find the largest number in an array without using Math.max. 
====================================================================
*/
let Number = [10, 30, 40, 50, 60, 80];
let largest = Number[0];
for (let i = 0; i < Number.length; i++) {
  if (Number[i] > largest) {
    largest = Number[i];
  }
}
console.log(largest);








/*
=============================================================
5. Find the sum of all numbers in an array using a loop. 
=============================================================
*/
let numArr = [10, 20, 30, 40, 50, 60];
let totalNumber = 0;
for (let i = 0; i < numArr.length; i++) {
    totalNumber = totalNumber + numArr[i];
}
console.log(totalNumber);








/*
======================================================
6. Reverse an array without using reverse(). 
======================================================
*/
function reverseArray(arr) {
  let reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  return reversed;
}
const originalArray = [1, 2, 3, 4, 5];
console.log(reverseArray(originalArray));








/*
================================================
7. Remove duplicate values from an array. 
================================================
*/
let value = [1, 1, 2, 3, 4, 4, 5, 6];
let removeDuplication = [...new Set(value)];
console.log(removeDuplication);









/*
================================================================================================
8. Join two arrays with concat, then convert the result into a string with join("-"). 
================================================================================================
*/
let arr1 = [10,20,40,50];
let arr2 = [60,70,80,90];
let arr3 = arr1.concat(arr2);
let result = arr3.join("-");
console.log(result);








/*
===========================================================
9. Flatten [1, [2, [3, [4]]]] into a single array. 
===========================================================
*/
let data = [1,[2,[3,[4]]]];
let flattenResult = data.flat(3);
console.log(flattenResult);








/*
==============================================================
10. Count how many times each element appears in an array. 
==============================================================
*/
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

function countOccurrences(arr) {
  let counts = {};

  for (let item of arr) {
    counts[item] = (counts[item] || 0) + 1;
  }

  return counts;
}

console.log(countOccurrences(fruits));








/*
=====================================================
11. Find the second largest number in an array.
=====================================================
*/
const numbers = [10, 5, 20, 8, 20, 15];

function findSecondLargest(arr) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let num of arr) {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num !== largest) {
      secondLargest = num;
    }
  }

  return secondLargest;
}

console.log(findSecondLargest(numbers));








/*
=====================================================
12. Rotate an array to the right by k positions.
=====================================================
*/
function rotateArray(arr, k) {
  k = k % arr.length;
  let slicedPart = arr.splice(arr.length - k);
  arr.unshift(...slicedPart);
  return arr;
}

let myArr = [1, 2, 3, 4, 5];
console.log("Original Array:", [1, 2, 3, 4, 5]);
console.log("Rotated Array (k=2):", rotateArray(myArr, 2));








/*
========================================================
13. Merge two sorted arrays into one sorted array. 
========================================================
*/
function mergeSortedArrays(arr1, arr2) {
  let merged = [];
  let i = 0;
  let j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      merged.push(arr1[i]);
      i++;
    } else {
      merged.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    merged.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    merged.push(arr2[j]);
    j++;
  }

  return merged;
}

const sorted1 = [1, 3, 5, 7];
const sorted2 = [2, 4, 6, 8];
console.log("Merged Array:", mergeSortedArrays(sorted1, sorted2));








/*
================================================================================
14. An array has numbers 1 to n with one missing.Find the missing number.
================================================================================
*/
function findMissingNumber(arr, n) {
  const expectedSum = (n * (n + 1)) / 2;

  let actualSum = 0;
  for (let num of arr) {
    actualSum += num;
  }

  return expectedSum - actualSum;
}

const Misnumbers = [1, 2, 4, 5, 6];
console.log("Missing Number:", findMissingNumber(Misnumbers, 6));








/*
===============================================
15. Split an array into chunks of size n. 
===============================================
*/
function chunkArray(arr, n) {
  const result = [];
  for (let i = 0; i < arr.length; i += n) {
    result.push(arr.slice(i, i + n));
  }
  return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8], 3));








/*
==================================================================================================
16. Create a 3x3 matrix (array of arrays). Print one element and then print every row.
==================================================================================================
*/
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(matrix[1][1]);

for (let i = 0; i < matrix.length; i++) {
  console.log(matrix[i]);
}








/*
====================================================================================================
17. Predict the output: let a = [1,2]; let b = a; b.push(3); console.log(a); Then make 
a real copy.
====================================================================================================
*/
let a = [1,2];
let b = a;
b.push(3)
console.log(a);
//output :- [1,2,3]








/*
===========================================================================================================
18. Create [1,2,3,4,5] using Array.from({length: 5}, ...). Create an array of 5 zeros using 
fill. 
===========================================================================================================
*/
const arrOne = Array.from({ length: 5 }, (_, index) => index + 1);
console.log(arrOne);

const arrTwo = new Array(5).fill(0);
console.log(arrTwo);








/*
====================================================
19. Find the common elements of two arrays. 
====================================================
*/
function findCommonElements(arr1, arr2) {
  return arr1.filter(item => arr2.includes(item));
}

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
console.log(findCommonElements(array1, array2));








/*
===================================================================================
20. Move all zeros in an array to the end, keeping the order of the others. 
===================================================================================
*/
function moveZerosToEnd(arr) {
  let index = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[index] = arr[i];
      index++;
    }
  }
  while (index < arr.length) {
    arr[index] = 0;
    index++;
  }
  return arr;
}

const numberArr = [0, 1, 0, 3, 12];
console.log(moveZerosToEnd(numberArr));








/*
=======================================================================
21. Check if an array of numbers is sorted in ascending order. 
=======================================================================
*/
function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }
  return true;
}

console.log(isSorted([1, 2, 3, 4, 5]));
console.log(isSorted([1, 3, 2, 4, 5]));








/*
====================================================================================
22. Check whether two arrays are equal (same values in the same order).
====================================================================================
*/
function areArraysEqual(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) return false;
  }
  return true;
}

console.log(areArraysEqual([1, 2, 3], [1, 2, 3]));
console.log(areArraysEqual([1, 2, 3], [1, 3, 2]));








/*
===================================================================================================
25. Predict the output: const arr = [1,2,3]; arr.length = 0; console.log(arr); and 
arr[5] = 9; console.log(arr.length); 
===================================================================================================
*/
const arrone = [1, 2, 3];
arr1.length = 0;
console.log(arrone);

const arrtwo = [1, 2, 3];
arrtwo[5] = 9;
console.log(arr2.length);