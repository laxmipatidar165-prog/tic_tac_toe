let userscore = 0;
let compscore = 0;
const choice = document.querySelectorAll(".choice");
let message = document.querySelector("#msg");
let paraUserScore = document.querySelector("#yourscore");
let paraCompScore = document.querySelector("#compscore");


console.log(choice);
const gencompchoice = () => {
    c  = ["rock","paper","scissor"];
    const idx = Math.floor(Math.random()*3);
    return c[idx];
}
const showWinner = (userwin,compchoice,userchoice) => {
    if (userwin ==true) {
        console.log("you won :)");
        userscore++ ;
        paraUserScore.innerText = userscore;
        message.innerText = `You win!!! your ${userchoice} beats ${compchoice}`;
        message.style.backgroundColor = "green";    
    }
    else {
        console.log("computer won :(");
        compscore++;
        paraCompScore.innerText = compscore;
        message.innerText = `you lost :( ${compchoice} beats your ${userchoice}`;
        message.style.backgroundColor = "red";
    }
}
const draw = () => {
    console.log("the game was draw");
    message.innerText = "Draw!! Play Again";
    message.style.backgroundColor = "#5c6b73";
    
}


const play =(userchoice) => {
    const compchoice = gencompchoice();
    console.log("your choice",userchoice);
    console.log("comp choice",compchoice);
    if(userchoice === compchoice) {
        draw();
    }
    else {
        let userwin = true;
        if(userchoice === "rock") {
           userwin =  compchoice === "scissor"? true : false;
        }
        else if(userchoice ==="paper") {
            userwin = compchoice === "rock"?true :false ;
        }  
        else{
            userwin = compchoice === "paper"?true :false;
        }
        showWinner(userwin,compchoice,userchoice);
    }
    }


choice.forEach((choice) =>  {
    choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
    play(userchoice); })
    
})

