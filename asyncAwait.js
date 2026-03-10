//APIs
const para1 = document.querySelector("#p1");
const para2 = document.querySelector("#p2");
const btn = document.querySelector("#b1");
let URL = " https://official-joke-api.appspot.com/random_joke";
const getFacts = async () => {
    let response =  await fetch(URL);
    console.log(response);
    let data = await response.json();
    console.log(data);
    para1.innerText = data.setup;
    para2.innerText = data.punchline;
}
btn.addEventListener("click",getFacts);
