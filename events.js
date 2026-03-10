/* you can see in file connect5.html that handling events in HTML itself becomes too lengthy and
 confusing that's whay we use javascript for this*/
b1 = document.querySelector("#btn1");
b1.onclick = () => {
    console.log("you single clicked the button");
}
b1.ondblclick = () => {
    console.log("you double clicked the button");
}
box = document.querySelector("#box1");
box.onmouseover  = () => {
    console.log("you are inside the box");
    
}
b1.onclick = (p) => {
    console.log(p);
    console.log(p.type);
    console.log(p.target);
}
//event listeners 
b2 = document.querySelector("#btn2");
const  f = () => {
    console.log("you clicked the secon button");
}
b2.addEventListener("click",f); //to add the event 
b2.removeEventListener("click",f); // to remove the above event 
/* Qs. Create a toggle button that changes the screen to dark-mode when clicked & light-mode
when clicked again. */
/* b3  = document.querySelector("#btn3");
mode = "light"
const g = () => {
    if (mode === "light") {
        mode = "dark";
        document.querySelector("body").style.backgroundColor = "black";
    }
    else {mode = "light"
        document.querySelector("body").style.backgroundColor = "white";}
    console.log(mode);

}
b3.addEventListener("click",g); */
//or 
b3  = document.querySelector("#btn3");
mode = "light"
const g = () => {
    if (mode === "light") {
        mode = "dark";
        document.querySelector("body").classList.add("dark");
        document.querySelector("body").classList.remove("light");
    }
    else {mode = "light";
        document.querySelector("body").classList.add("light");
        document.querySelector("body").classList.remove("dark");
    }
console.log(mode);
}
b3.addEventListener("click",g);


