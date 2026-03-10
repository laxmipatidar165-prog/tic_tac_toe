//alert("hey!!!")
let m = document.getElementById("heading1");

console.dir(m);
let n = document.getElementsByClassName("c1");
console.log(n);
console.dir(n);
let para = document.getElementsByTagName("h1");
console.log("p",para);
let o = document.getElementsByTagName("p");
console.log(o);
let firstEl = document.querySelector("p");
console.dir(firstEl);
let AllEl = document.querySelectorAll("P");
console.dir(AllEl);
/* Qs. Create a H2 heading element with text - "Hello JavaScript". Append "from Apna College
students" to this text using JS. */
let heading = document.querySelector("h4");
console.log(heading) ;
heading.innerText = heading.innerText + "from Apna College students"
/* Qs. Create 3 divs with common class name - "box". Access them & add some unique text to each
of them.*/
let a = document.querySelectorAll(".box");
console.dir(a);
console.log(a[0]);
a[0].innerText = a[0].innerText + "Abc" ;
a[1].innerText = a[1].innerText + "def" ;
a[2].innerText = a[2].innerText + "ghi" ;


//attributes
let division = document.querySelector("h1");
let x = division.getAttribute("id");
console.log(division);
console.log(x);
let y = division.setAttribute("class","new class");
console.log(y);
//style 
let z = document.querySelector("div");
console.log(z);
let h = z.style;
console.log(h);
//inserting elements 
//let's add a button using javascript 
newButton = document.createElement("button");
newButton.innerText = "click on me :)" ;
console.log(newButton);
//add the button inside div ate the end of the div
z.append(newButton);
//add at the starting inside div
z.prepend(newButton);
//add the button outside and before the div
z.before(newButton);
//add the button outside and after the div
z.after(newButton);

//to remove the elements
let para2 = document.querySelector("p2");
para2.remove();
/* Qs. Create a new button element. Give it a text "hello, click me", background color of red
 & text color of white.
Insert the button as the first element inside the body tag. */
newBtn = document.createElement("button");
newBtn.innerText = "Hello, click me ";
newBtn.style.backgroundColor = "red";
newBtn.style.color = "white";
w = document.querySelector("body");
w.prepend(newBtn);
/* Qs. Create a <p> tag in html, give it a class & some styling.
Now create a new class in CSS and try to append this class to the <p> element.
Did you notice, how you overwrite the class name when you add a new one?
Solve this problem using classList. */
para1 = document.querySelector("p");
para1.classList.add("newClass");