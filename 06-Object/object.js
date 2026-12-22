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
identifyValue.hasOwnProperty('city')