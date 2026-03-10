const tax = {
    caltax() {
        console.log("tax is 10%");
    }
    
}
const marks = {
    name : "Laxmi",
    stuMarks : 77,
    result : function() {
        console.log("students mark is",this.stuMarks);
    }
}
/*to set  our own object to prototype hum tax object ka function 
marks object me bhi use kr payenge iski help se */
marks.__proto__ = tax ;
console.log(marks);
//classes in javascript 
class clothing {
    constructor(tops,bottoms) {
        console.log("the tops and bottoms are :");
        this.tops = tops;
        this.bottoms = bottoms;

    }
    top() {
        console.log("tops");
    }
    bottom() {
        console.log("bottoms");
    }
    category(x) {
        this.clothName = x;
        console.log(x);


    }    
    }

    
type = new clothing();
console.log(clothing);
console.log(type);
type.category("shirt");
selected = new clothing("shirt","trouser");

console.log(selected);
//inheritance
class dailyActivities {
    constructor(name) {
        this.name = name;
        console.log(name);
    }
    eat() {
        console.log("have breakfast ");
    }
    workout() {
        console.log("let's workout");
    }
    sleep() {
        console.log("time to bed");

    }
}
normal = new dailyActivities("todolist");
console.log(normal);


class employee extends dailyActivities {
    constructor(name) {
        super(name);
     
    }

    work() {
        console.log("time to work ");
    }
}
employeeobj = new employee();
console.log(employeeobj);
//error handling
   let a = 7;
   let b = 6;
    console.log(a+b);    
try {

    console.log(a+c);//here c is not defined so it will give error

} catch(x) {
    console.log(x);
}
  console.log(a-b); 
  /*Qs. You are creating a website for your college. Create a class ClgData with 2 properties, name &
email. It also has a method called viewData( ) that allows user to view website data.
class ClgData {
    constructor(name,email) {
        this.name = name;
        this.email = email;
    }
    viewData() {
        console.log("this is the required data");
    }
}
user = new ClgData("nikhil","nikhil56@email.com")
console.log(user);
console.log(user.viewData());*/
/* Qs. Create a new class called Admin which inherits from ClgData Add a new method called
editData to Admin that allows it to edit website data.
class Admin extends ClgData {
    constructor(name,email){
    super(name,email);
}
    editData() {
        console.log("this is the edited data ");
    }
}
head = new Admin("vijay","vijay4@email.com");
console.log(head);
console.log(head.editData());
//setTimeout 
const hello =() => {
    console.log("hello");
}
setTimeout(hello,1000);*/
//callback hell 
/*function getData(dataID,getuserData) {
    setTimeout( () => {
        console.log("data",dataID);
        if(getuserData){
        getuserData();
        }
    },1000);
}
getData(1, ()=> {
    getData(2, () => {
        getData(3, () => {
            getData(4);
        });
    });
});*/
//promises
/*function f() {
    return new Promise((resolve,reject) => {
        console.log("heyyy");
        resolve("success");
        //reject("error");
    })

}
console.log(f());
let x = new f();
x.then(()=> {
    console.log("success");

});
x.catch(() =>{
    console.log("there is an error");
})*/
//promise chain 
/*function asyncfunc1() {
    return new Promise((resolve,reject) => {
        setTimeout(()=> {
            console.log("data1");
        },5000);
        resolve("success");
    })
}
function asyncfunc2() {
    return new Promise((resolve,reject) => {
        setTimeout(()=> {
            console.log("data2");
        },5000);
        resolve("success");
    })
}
console.log("fetching data1");
let f1 = asyncfunc1();

f1.then((res) => {
    console.log("fetching data2");
    let f2 = asyncfunc2();
    f2.then((res) => {
    });
});*/


function asyncFunc1() {
return new Promise((resolve, reject) =>{
setTimeout(() =>{
console. log ("data1");
}, 4000);
resolve ("success");})};

function asyncFunc2() {
return new Promise((resolve, reject) => {
setTimeout(() => {
console. log("data2");
}, 4000);
resolve("success");
})};
console. log("fetching data1 .... ");
let p1= asyncFunc1();
p1.then((res) => {
console. log("fetching data2 .... ");
let p2= asyncFunc2();
p2.then((res)=>{});
});



//async await

function getData(dataID) {
    return new Promise((resolve ,reject) => {
        setTimeout(()=> {
            console.log("data",dataID);
        },2000);
        resolve("success");
    })
}
async function getallData() {
    console.log("getting data1");
    await getData(1);
    console.log("getting data2");
    await getData(2);
    console.log("getting data3");
    await getData(3);

}
getallData();