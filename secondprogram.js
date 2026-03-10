//loops in javascript
//1 for loop
for(let q = 1;q<=5;q++) {
  console.log("I am using loop",q,"times");
}
//calculating sum of 1 to 9 using for loop
let sum = 0;
for(z= 0;z<=9;z++) {
  sum = sum +z;
  
}
  console.log("the sum of 1 to 9 is",sum);
//2 while loop
let i =1;
while(i<=5) {
    console.log("i am using loop ",i,"times");
    i++;
}
//3 do while loop
let j = 1;
do {
    console.log("i am using loop", j ,"times");
        j++;
} while (j<=5);
//for of loop
let e = "hello world";
for(k of e) {
    console.log(k);

}
// to find the size of string
let size = 0;
for(l of e) {
    console.log(l);
    size++ ;

}
console.log("the size of ",e,"is:",size);
//for in loop
let std =  {
    "name":"rahul kumar",
    "age" : 19,
    "CGPA" : 7.5,
    "isPass" : true
}
for(m in std) {
    console.log("the key is :",m,"and its value is:",std[m]);
    
}
//prob 1 print all even numbers between o to 100
// first we print all numbers from 0 to 100
for( let w = 0;w<=100;w++){
    console.log(w);

}
//now for even numbers
let x = 0 
  console.log( "even numbers between 0 to 100 are :");
while(x<=100) {
    if(x%2 ==0) {
        console.log(x);
    }
    x++;
}
/*prob 2 create a game where you start with any random game number. Ask the user to keep guessing the game number
until the user enters the correct value */
//solution-
/*GameNo = 49;
let y = prompt("guess the number:");
while(y != GameNo){
    y = prompt("you guesseg it wrong,please try again");
}
console.log("yayyy!!,you guessed it correctly");*/

//strings
p = "    hello world"
q = "what's Up"
console.log("the string is ",p,"and its length is ",p.length,"with",p[4],"at index 4");
console.log(p.toUpperCase());
console.log(p.toLowerCase());
console.log(p.trim());
console.log(p.slice(5,9));
console.log(p.concat(q));
console.log(p.replace("e","o")); // replace e with o in string p
console.log("the character at index 7 in p is",p.charAt(7));
// template literals 
let st =  {
    "name":"rahul kumar",
    "age" : 19,
    "CGPA" : 7.5,
    "isPass" : true
}
//lengthy way- 
console.log("the name of the student is",st.name,"and his CGPA is",st.CGPA);
//using template literals - 
console.log(`the name of the student is ${st.name} and his CGPA is ${st.CGPA}`);
/* prob 3 - prompt the user to enter the full name amd then generate the username that
 should start with @  followed by name and end with length of the name */
 //soln - 
 let n = prompt("enter your name ")
 console.log(`your username is @${n}${n.length}`);
 //arrays
 let marks = [79,86,92,83,76];
 console.log(marks);
 //looping over an array 
 for(let idx = 0 ;idx< marks.length;idx++) {
    console.log(marks[idx]);

 }
 // using for of loop
 for(eachelement of marks) {
    console.log(eachelement);
 }
// prob 3 for the given array StuMarks = [85,97,44,37,76,60] find the avg. marks
 let StuMarks = [85,97,44,37,76,60] ;
 let SUM = 0;
 for(m=0;m<StuMarks.length;m++) {
    SUM = SUM + StuMarks[m] ;

 }
 console.log(StuMarks);
 console.log(SUM);
 console.log("the average of the above array is :",SUM/6);
//prob 4
/* For a given array with prices of 5 items -> [250, 645, 300, 900, 50]
All items have an offer of 10% OFF on them. Change the array to store final price after
applying offer. */
//1. using for of loop
let indx  = 0;
let arr2 = [250, 645, 300, 900, 50] ;
for(val of arr2){
    console.log(`the price of the items is ${val}`);
    offer = val/10 ;
    val -= offer;
    console.log("the price after offer is",val);
}
//using for loop
for(a=0;a<arr2.length;a++) {
    offer = arr2[a]/10;
    arr2[a] -= offer;

}
console.log("the prices after offer is",arr2);

//array methods
let items = ["pen","pencil","eraser"];
//1
items.push("sharpener","scale"); // array ke end me add kr degaa
console.log(items);
//2
items.pop(); // last wala element delete kr dega
console.log(items);
//3
console.log(items.toString());
//4
items.unshift("whitener"); //items ke starting me add kr dega
console.log(items);
//5
items.shift(); //items ka phla element delete kr dega
console.log(items);
//6
arr3 = arr2.concat(items);
console.log(arr3);
//7
console.log(items.slice(1,3));
//8 splice
let arr4 = [3,7,2,9,3,8,4,9,0,2,456,7];
console.log(arr4);
arr4.splice(3,4,0,1,2,3);
console.log(arr4);
arr4.splice(3,0,1,1,1);
console.log(arr4);
arr4.splice(3,3);
console.log(arr4);
arr4.splice(3,1,9);
console.log(arr4);
/* prob 5
 Qs. Create an array to store companies 
-> "Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"
a. Remove the first company from the array
b. Remove Uber & Add Ola in its place
c. Add Amazon at the end */

let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
console.log(companies);
//a
companies.shift();
console.log(companies);
//b
companies.splice(1,1,"ola");
console.log(companies);
//c
companies.push("Amazon");
console.log(companies);
