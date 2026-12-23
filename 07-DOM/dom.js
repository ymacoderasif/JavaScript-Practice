/*                                                             ============== All The Best ===================                                                          */







/*
==========================================================================
1. Change the text of an <h1 id="title"> using getElementById. 
==========================================================================
*/
let selectHeading = document.getElementById("title");
selectHeading.textContent = "Hello World";







/*
========================================================================
2. Select the first element with class item using querySelector. 
========================================================================
*/
let selectfirst = document.querySelector(".para");







/*
===============================================================================
3. Select all <li> elements with querySelectorAll and loop over them. 
===============================================================================
*/
let selectall = document.querySelectorAll("li");
for(let i = 0; i < selectall.length;i++){
    console.log(selectall[i]);
}