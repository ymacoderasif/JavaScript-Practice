/*                                                             ============== All The Best ===================                                                          */







/*
=======================================================================================================
1. Create a person object with name, age and city. Access a value with dot notation and with 
bracket notation. 
=======================================================================================================
*/
let personObject = {
  Name: "Mohd Asif",
  Age: 22,
  City: "Noida",
};
personObject.Name
personObject['city']








/*
=====================================================================
2. Add a new property, update an existing one and delete one. 
=====================================================================
*/
let property = {
    Name: "karan",
    age : 19,
    city : "GZB"
}
property.Course = "BCA";
property.age = 22;
delete property.Course;








/*
=====================================================================
3. Check if a property exists using in and hasOwnProperty. 
=====================================================================
*/
let identifyValue = {
    name : "vishal",
    age : 24,
    Gender: "Male"
}
"city" in identifyValue;
identifyValue.hasOwnProperty('city');








/*
================================================================================
4. Loop through an object using for...in and print each key and value. 
================================================================================
*/
let valueKey = {
  Name: "priya",
  Course: "BBA",
  age: 25,
  Gender: "Female",
};
for (let val in valueKey) {
  console.log(val, valueKey[val]);
}








/*
===========================================================================
5. Use Object.keys, Object.values and Object.entries on one object. 
===========================================================================
*/
let Pair = {
    Name: "Vani",
    Age: 19,
    Course: "BCA",
    Gender: "Female"
}
Object.keys(Pair);
Object.values(Pair);
Object.entries(Pair);








/*
=============================================================================
6. Access a deeply nested property safely using optional chaining (?.). 
=============================================================================
*/
let deepValue = {
  Name: "Mohd Asif",
  Age: 22,
  Address: {
    pincode: 201301,
    location: {
      city: "Noida",
    },
  },
};
deepValue.Address?.location['city']








/*
==================================================================================
7. Add a method to an object that uses this to return a full introduction. 
==================================================================================
*/
const person = {
  name: "Asif",
  age: 22,
  city: "Delhi",
  introduce: function () {
    return `Hello, my name is ${this.name}, I am ${
      this.age
    } years old and I live in ${this.city}.`;
  },
};
console.log(person.introduce());








/*
==================================================================================================
8. Use shorthand property names and a computed property name [key] in an object literal. 
==================================================================================================
*/
let name = "Mohd Asif";
let age = 22;
let key = "city";

let user = {
    name,
    age,
    [key]: "Noida"
};

console.log(user);








/*
===================================================================================================
9. Predict the output: const a = {x:1}; const b = a; b.x = 2; console.log(a.x); Then 
make a real copy. 
===================================================================================================
*/
const a = {
    x:1
}
const b = a;
b.x = 2;
console.log(a.x);








/*
============================================================================================
10. Predict the output: Object.freeze on an object and then changing a property. 
============================================================================================
*/
let userOne = {
    name: "Asif",
    age: 22
};

Object.freeze(userOne);

userOne.age = 25;

console.log(userOne);








/*
===================================================
11. Merge two objects using Object.assign. 
===================================================
*/
let objOne = {
  Name: "Raran",
  Age: 22,
  City: "Noida",
};

let objTwo = Object.assign(
  {
    Address: "gali no 8",
    pincode: 201301,
  },
  objOne,
);
console.log(objTwo);








/*
==============================================================
12. Count the number of properties in an object. 
==============================================================
*/
let userCount = {
  Name: "Asif",
  Age: 22,
  Course: "BCA",
};
let CountUser = Object.keys(userCount).length;
console.log(CountUser);







/*
====================================================
13. Swap keys and values of an object. 
====================================================
*/
let UserValue = {
  Name: "Asif",
  Age: "22",
  City: "Noida",
};

let swapped = {};

for (let key in UserValue) {
  swapped[UserValue[key]] = key;
}

console.log(swapped);








/*
=======================================================================
14. Given an array of people objects, find the oldest person. 
=======================================================================
*/
let people = [
  { Name: "Asif", age: 25 },
  { Name: "Vishal", age: 40 },
  { Name: "Vani", age: 50 },
  { Name: "ayan", age: 60 },
];
let oldestpeople = people[0];
for (let val of people) {
  if (val.age > oldestpeople.age) {
    oldestpeople = val;
  }
}
console.log(oldestpeople);








/*
===========================================================================
15. Group an array of objects by a property (for example by city). 
===========================================================================
*/
let peoplegroup = [
  { Name: "Asif", city: "Noida" },
  { Name: "Vishal", city: "Delhi" },
  { Name: "Vani", city: "Noida" },
  { Name: "Ayan", city: "Delhi" },
  { Name: "Rahul", city: "Mumbai" },
];

let grouped = {};

for (let val of peoplegroup) {
  if (grouped[val.city]) {
    grouped[val.city].push(val);
  } else {
    grouped[val.city] = [val];
  }
}

console.log(grouped);








/*
===============================================================================================
16. Convert an array of [key, value] pairs into an object using Object.fromEntries. 
===============================================================================================
*/
let ConvertArr = [
  ["Name", "Asif"],
  ["Age", 22],
  ["Course", "BCA"],
];
let ConvertResult = Object.fromEntries(ConvertArr);
console.log(ConvertResult);








/*
=====================================================================
17. Check whether two objects have the same keys and values. 
=====================================================================
*/
let obj1 = {
  Name: "Asif",
  Age: 22,
  City: "Noida",
};

let obj2 = {
  Name: "Asif",
  Age: 22,
  City: "Noida",
};

let keys1 = Object.keys(obj1);
let keys2 = Object.keys(obj2);

let result = true;

if (keys1.length !== keys2.length) {
  result = false;
} else {
  for (let key of keys1) {
    if (!keys2.includes(key) || obj1[key] !== obj2[key]) {
      result = false;
      break;
    }
  }
}

console.log(result);