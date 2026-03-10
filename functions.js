function f(x,y) {
    s = x + y ;
    return s;

}
console.log(f(5,7));
//making functions using arrow functions
//sum function
const sum = (x,y) => { 
    return x + y ;
}
console.log(sum(3,3));
/* Qs. Create a function using the "function" keyword that takes a String as an argument &
returns the number of vowels in the string. */
function countVowels(str) {
    let count = 0;
    for( const c of str) {
        if (c == "a"||c == "e"||c == "i"||c == "o"||c == "u") {
            count++ ;
        }
    
    }
    return count;
}
console.log(countVowels("laxmi"));
//using arrow function 
const vowelcount = (str) => {
     let count = 0;
    for( const c of str) {
        if (c == "a"||c == "e"||c == "i"||c == "o"||c == "u") {
            count++ ;
        }
    
    }
    return count;
}
// forEach loop in arrays 
arr1 = ["delhi","mumbai","indore","pune"];

arr1.forEach((val,idx,arr1) => {
    console.log(val.toUpperCase(),idx,arr1);
     
})
//here using forEach we can print individual value,index and the entire array
/* Qs. For a given array of numbers, print the square of each value using the forEach loop.*/
let arr2 = [2,7,24,9,4,10];
arr2.forEach((val) => {
    console.log(val**2);
})
//or 
function sq(a)  {
    console.log(a*a) ;
}
console.log( arr2.forEach(sq));

// some more array methods 
// 1. map
let arrnew = arr2.map((val) => {
    return val**2;
})
console.log(arrnew);
//2. filter
let arr_odd = arr2.filter((e) => {
    return e%2 !== 0;
})
console.log(arr_odd)
//3. reduce
let arr3 = [1,2,3,4,5];
let arr4 = arr3.reduce((result,currValue) => {
    return result + currValue ;
})
console.log(arr4);
/* Let's Practice

Qs. We are given array of marks of students. Filter out of the marks of students that scored 90+.
 marks  = [84,93,64, 99, 86] */
 let  marks  = [84,93,64, 99, 86];
 let m1 = marks.filter((m) => {
    return m > 90 ;
 })
 console.log(m1);
 /* Qs. Take a number n as input from user. Create an array of numbers from 1 to n.
Use the reduce method to calculate sum of all numbers in the array.
Use the reduce method to calculate product of all numbers in the array. */
let n = prompt("enter a number");
let arr5 = [];
for(let i = 1;i<=n;i++) {
    arr5[i-1] = i;
}
console.log(arr5);
//sum 
arrsum = arr5.reduce((p,a) => {
    return p+a;
})
console.log(arrsum);
//multiply
arrmul = arr5.reduce((p,a) => {
    return p*a;
})
console.log(arrmul);
