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








/*
====================================================================
12. Select an image and change its src and alt attributes.
====================================================================
*/
let selectImage = document.querySelector("img");
selectImage.setAttribute("src","https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/1200x1800-old/21619/SM1125638.jpg?date=Fri%20Dec%2025%202026%2000:06:06%20GMT+0530%20(India%20Standard%20Time)");
selectImage.setAttribute("alt","image");








/*
=======================================================================
13. Select a link and change its href attribute to Google's URL.
=======================================================================
*/
let ancharselect = document.querySelector("a");
ancharselect.setAttribute("href","https://www.google.com/");








/*
===========================================================================================
14. Create a div, add the text "Hello World" inside it, and append it to the body.
===========================================================================================
*/
let creatediv = document.createElement("div");
creatediv.textContent = "Hello World";
document.querySelector("body").append(creatediv);








/*
===========================================================================================
15. Create a div, add an h2 and a paragraph inside it, and then append it to the body.
===========================================================================================
*/
let creaDiv = document.createElement("div");
creaDiv.textContent = "Main Div";
let creaH2 = document.createElement("h2");
creaH2.textContent = "Heading Tag";
let creatparag = document.createElement("p");
creatparag.textContent = "Paragraph tag";
creaDiv.appendChild(creaH2);
creaDiv.appendChild(creatparag);
document.querySelector("body").append(creaDiv);
console.log(creaDiv);








/*
=======================================================
16. Prepend a new paragraph inside an existing div.
=======================================================
*/
let createpra = document.createElement("p");
createpra.textContent = "Mohd Asif";
document.querySelector("div").prepend(createpra);








/*
======================================================================
17. When a button is clicked, add a new paragraph inside the div.
======================================================================
*/
let clickbtn = document.querySelector("button");
clickbtn.addEventListener("click",function(){
    let createNewPara = document.createElement("p");
    document.querySelector("div").appendChild(createNewPara);    
});








/*
================================================================
18. When a button is clicked, remove an existing paragraph.
================================================================
*/
let clickbtne = document.querySelector("button");
clickbtne.addEventListener("click",function(){
    let rempra = document.querySelector("p");
    rempra.remove(); 
});








/*
=============================================================================
19. When a button is clicked, remove all the content inside the div.
=============================================================================
*/
let rembtn = document.querySelector("button");
rembtn.addEventListener("click",function(){
    let divselect = document.querySelector("div");
    divselect.textContent = "";
});








/*
====================================================================
20. When a button is clicked, change the text of a heading.
====================================================================
*/
let changebtn = document.querySelector("button");
changebtn.addEventListener("click",function(){
    let clichnBtn = document.querySelector("h1");
    clichnBtn.textContent = "Hello World";
});








/*
===============================================================================================
21. When the user types something in an input field, display its value in a paragraph.
===============================================================================================
*/
let seleinput = document.querySelector("input");
seleinput.addEventListener("input",function(detils){
    let paragraphSelet = document.querySelector("p");
    paragraphSelet.textContent = `${detils.target.value}`;
});








/*
==============================================================================================
22. When the user changes a select option, display the selected value in a paragraph.
==============================================================================================
*/
let userChange = document.querySelector("select");
userChange.addEventListener("change",function(dets){
    let userpara = document.querySelector("p");
    userpara.textContent = `Selected Value: ${dets.target.value}`;
});








/*
=====================================================================================================
23. When the user presses any key on the keyboard, display the name of that key on the screen.
=====================================================================================================
*/
let changPara = document.querySelector("p");
window.addEventListener("keydown",function(val){
    changPara.textContent = `${val.key}`;
});








/*
======================================================================================================================
24. When a button is clicked, add a CSS class to a div. When the button is clicked again, remove that class.
======================================================================================================================
*/
let clasbtn = document.querySelector("button");
clasbtn.addEventListener("click", function () {
  let divClas = document.querySelector("div");
  divClas.classList.toggle("firstBox");
});








/*
===================================================================================================================
25. Notification Box: When a button is clicked, create a notification message and display it on the screen.
===================================================================================================================
*/
let NotifBtn = document.querySelector("button");
NotifBtn.addEventListener("click",function(){
    let creaNotif = document.createElement("h3");
    creaNotif.textContent = "Success!";
    let creaNotifpara = document.createElement("p");
    creaNotifpara.textContent = "Your notification has been displayed successfully.";
    document.querySelector("body").append(creaNotif);
    document.querySelector("body").append(creaNotifpara);
});








/*
============================================================================================
26. Image Changer: When a button is clicked, change the src attribute of an image.
============================================================================================
*/
let chanImagSrc = document.querySelector("button");
chanImagSrc.addEventListener("click",function(){
    let imagclick = document.querySelector("img");
    imagclick.setAttribute("src","https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/1200x1800-old/15717/SM643420.jpg?date=Fri%20Dec%2025%202026%2015:12:38%20GMT+0530%20(India%20Standard%20Time)");
});








/*
==================================================================================================================
27. Dynamic List: Type an item in an input field. When the Add button is clicked, add that item to a list.
==================================================================================================================
*/
let carBtn = document.querySelector("button");
let undorder = document.querySelector("ul");
carBtn.addEventListener("click",function(carval){
    let cartinput = document.querySelector("input");
    let list = document.createElement("li");
    list.textContent = `${cartinput.value}`;
    document.querySelector("ul").appendChild(list);
        
});








/*
==================================================================================================
28. Remove Item: Create a button that allows you to select and remove an item from a list.
==================================================================================================
*/
let remList = document.querySelector("button");
remList.addEventListener("click",function(){
    let listclick = document.querySelector("#mango");
    listclick.remove();
});








/*
==============================================================================================================
29. Live Preview: Type a name in an input field and automatically display "Hello, [name]" on the screen.
==============================================================================================================
*/
let disinput = document.querySelector("input");
disinput.addEventListener("input",function(inpValue){
       let disheading = document.querySelector("h1");
       disheading.textContent = ` Hello. ${disinput.value}`;
    
});








/*
========================================================================================================================================================
Q30. Character Counter: Create an input field that displays the total number of characters typed in a paragraph and updates automatically.
========================================================================================================================================================
*/
let charCount = document.querySelector("input");
charCount.addEventListener("input",function(charVal){
    let charheading = document.querySelector("h1");
    charheading.textContent = `Character Count: ${charCount.value.length}`;
});