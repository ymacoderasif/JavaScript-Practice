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








/*
=============================================================================================================
4. Select an input using an attribute selector (for example input[type="email"]) and read its value. 
=============================================================================================================
*/
let selectInput = document.querySelector('input[type="email"]'  );
console.log(selectInput.value);








/*
=========================================================================================
5. Change a paragraph's content using innerHTML and again using textContent. 
=========================================================================================
*/
let changeparagraph = document.querySelector("p");
changeparagraph.innerHTML = "<h1>hello</h1>";
document.querySelector("h1");
changeparagraph.textContent = "hello World";
console.log(changeparagraph);








/*
=====================================================================================
6. Create a new <li> with createElement, set its text and add it to a <ul>. 
=====================================================================================
*/
let createEle = document.createElement("li");
createEle.textContent = "Apple";
document.querySelector("ul").append(createEle);








/*
=====================================================================
7. Remove an element using remove() and using removeChild. 
=====================================================================
*/
let remElement = document.querySelector("ul");
remElement.remove();

let parent = document.querySelector("div");
let child = document.querySelector("p");
parent.removeChild(child);








/*
========================================================================
8. Change the color and font size of a heading using element.style.
========================================================================
*/
let changeColor = document.querySelector("h1");
changeColor.style.color = "blue";
changeColor.style.fontSize = "250px";








/*
===========================================================================
9. Add and remove a CSS class using classList.add and classList.remove. 
===========================================================================
*/
let addClass = document.querySelector("p");
addClass.classList.add("box");
addClass.classList.remove("box")
console.log(addClass);








/*
==================================================================================
10. Ek button select karo aur uska text "Click Me" se "Welcome" kar do.
==================================================================================
*/
let click = document.querySelector("button");
click.addEventListener("click",function(){
    click.textContent = "Welcome";
});








/*
=================================================================
11. Select a paragraph and change its text color to red.
=================================================================
*/
let selectpara = document.querySelector("p");
selectpara.style.color = "red";