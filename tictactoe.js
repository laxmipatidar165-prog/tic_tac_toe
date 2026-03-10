allbox = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
let newbtn = document.querySelector(".newgame");
let msg = document.querySelector("#msg");
let msgcontainer = document.querySelector(".msg_container");
const win = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]
const g = () => {
    console.log("box");
}
turnO = true;
const disableboxes = () => {
    for(box of allbox) {
        box.disabled = true;
    }
}
const showWinner = (winner) => {
    msg.innerText = `congratulations!!! Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}
const enableboxes = () => {
    for(box of allbox) {
        box.disabled = false;
        box.innerText = "";
    }
    msgcontainer.classList.add("hide");

}
const restartGame = () => {
    turnO = true;
    enableboxes();

}
const draw = () => {
    msg.innerText = "game is draw!!";
    msgcontainer.classList.remove("hide");
    disableboxes();
} 
resetbtn.addEventListener("click",restartGame);
newbtn.addEventListener("click",restartGame);
const checkwin = () => {
    for (let x of win) {
        let p1 = allbox[x[0]].innerText;
        let p2 = allbox[x[1]].innerText;
        let p3 = allbox[x[2]].innerText;
        if(p1 != "" && p2 != ""&& p3 != "") {
            if (p1 === p2 && p2 == p3) {
                console.log(`the winner is ${p1}`);
                showWinner(p1);
            }
          
        } 
        }
        }


 let count = 0 ;
allbox.forEach((box) => {
    box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turnO === true) {
        box.innerText = "O";
        turnO = false;
    }
    else {
        box.innerText = "X";
        turnO = true;
    }
    box.disabled = true;
   
    count++ ;
    console.log(count);
    if(count === 9 && !checkwin()) {
        draw();
    }
    else {checkwin(); }
   

})
})




