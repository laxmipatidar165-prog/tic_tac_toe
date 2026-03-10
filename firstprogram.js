console.log("hey this is my first javascript program");
fullname = "Laxmi patidar"
age = 18
a = null
y  = undefined
console.log("my name is : ",fullname,"and my age is :",age);
console.log(a);
console.log(y);
var AGE = 18
var AGE = 19
console.log(AGE);
let rank = 1;
rank = 2;
isPass = true;
let i ;
console.log(rank);
const pi = 3.14;
console.log(pi);
console.log("the datatype of rank is :",typeof rank);
console.log("the datatype of fullname is :", typeof fullname);
console.log("the datatype of isPass is :", typeof isPass);
console.log("the datatype of i  is :", typeof i);
let x = BigInt('123');
console.log("the value of x is :",x,"and the datatype of x is :",typeof x);
let z = Symbol("hello");
console.log("the value of y is :",z,"and the datatype of y is :",typeof z);
const stuData = {
    Name : "tony",
    age : 24,
    cgpa : 8.2
}
console.log("stuData is give as-",stuData,"and the datatype of stuData is :",typeof stuData);
console.log("the CGPA of the student is - ",stuData["cgpa"]);

// arithmetic operators
let l = 8;
let m = 2;
let n = 6;
console.log("l = ",l,"m = ",m);
console.log("l+m = ",l+m);
console.log("l-m = ",l-m);
console.log("l*m = ",l*m);
console.log("l/m = ",l/m);
console.log("l%m = ",l%m);
console.log("l**m = ",l**m);
// unary opertaors 
l++;
console.log("the new value of l is ",l);
console.log("the new value of m is",m++); 
// post increment tha isliye phle value change hui pr print purani waali hi hui
console.log(m);
// ab wapas se print krwaya to value change ho gyi pre increment use krte to directly print ho jati. ex-
console.log("the new value of n is ",++n)
//same is applicable for decrement that is l--and --l 
//assignment operators 
l+= 4 ;
console.log("the new value of l is ",l);
console.log("the new value of l is ",l-=5);
console.log("the new value of m is ", m**=2);
// comparison operators
console.log("is the value of l and m is equal :",l==m);
console.log("l is greater than m :",l>m);
let j = 6;
let k = "6";
console.log("the value of j and k with their d type is :");
console.log(j, typeof j);
console.log(k, typeof k);
console.log("is the value of j and k is equal ",j == k);
/* j ek number he or k string fir bhi true show hoga kyumki js agar string me sirf number ho to usko number hi consider kr leta he
agar strict results chahiye toh hum === use krenge instead of == and !== instead of != */
console.log(" the value of j and k is equal ",j===k);
console.log(" the value of j and k is not equal ",j!==k);
let cond1 = l>m;
let cond2 = l>n;
console.log("cond1 = l>m,cond2 = l>n");
console.log("are both the conditions true:", cond1&&cond2);
console.log("the opposite of above line result is :",!(cond1&&cond2));
console.log("is any one of the condition is true:", cond1||cond2)
// conditional statemnets 
let age2 = 25;
if (age2 >= 18) {
    console.log("you can vote");
}
else {
  console.log("you cannot vote");
}
// ternary operator
let result = age>=18 ? "you are eligible":"you are not eligible";
console.log(result,"to vote");
//problem 1 take input from user and check if the number is a multiple of 5 or not
let w = prompt("enter a number ");
console.log("the number you entered is ",w);
if (w%5 == 0){
  console.log("the number is a multiple of 5");
}
else { 
  console.log("the number is not the multiple of 5");
}
//problem 2 giving grades to students 
let marks = prompt("enter your marks");
if (marks>=0 && marks<=49) {
  console.log("your grade point is E ");
}
else if (marks >= 50&&marks<=59){
   console.log("your grade point is D ");
}
else if (marks >= 60&&marks<=69) {
   console.log("your grade point is C ");
}
else if (marks >= 70&&marks<=79){
   console.log("your grade point is B ");
}
else if (marks >= 80&&marks<=100) {
   console.log("your grade point is A ");
}
else {
  console.log("please input correct marks");
}

