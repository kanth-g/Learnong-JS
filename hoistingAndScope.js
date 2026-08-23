/* in this  file we are going to learn what is Hoisting and scope chain */

//variable Hoisting
console.log("srikanth", lastName);
var lastName = 'gandasiri'
console.log("srikanth22", lastName);

// if you un comment it you will get error like before initilazatoin
// console.log(name);
let name ="Hellowowlrd";
console.log(name);


// const srik ;   //if you un comment it you will get like missing initilaztion Uncaught SyntaxError: Missing initializer in const declaration
const srik = "Gandasiri879879 ";
// srik = "gandasiri213"; // if uncomment it you will get error TypeError: Assignment to constant variable.
console.log(srik);


/* TDZ is an area you can not access variable untle it is you create or inilaization
    The Temparal dead zone is start from code block start and it will end the variable or function got initialzation

*/

{//TDZ Start from here
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
        // console.log(name); // If you want see error beforinitialzation
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    
    let name = 'srikanth';//TDZ ended Here
    

}

// Function Hoisting 

callLastName();

function callLastName(){
    console.log("Gandasiri ");
    callFirsName();
    // callMiddleName();// u will console error
}

let callMiddleName  = function(){
    return console.log("Gandasiri Gopal");    
}

function callFirsName(){
    console.log("Srikanth");
    // callMiddleName();
}




// scope 
/*
In JS We have Fout t ype os scope those Are
    1.Globals Scope : it means we access in side program it is created out side of block or functio scopr
    2. functional scope : it means we can access a variable inside function declaration an you can access inside function. if you trying to access out side of function you will get console error it should be inside function means not inside global and block level
    3. Block scope
    4.Module Scope
    */

// globals scope
var user = "amla";
 function nameOfParent() {
    console.log(user);
 }

 for (let index = 0; index < 2; index++) {
        console.log(user);  
 }
nameOfParent();
 //functional scope
        function greetSri(){
            var greeting = "Hello Srikanth";
            console.log(greeting);
            
        }
greetSri();
// console.log( greeting); // You will get error not defind because it has functiona svope

//BLock Scope

{
    var k = "hellow warngal"
    console.log(k);
    
}
console.log(k);


// scope chaining

var globalObj = "Hey Sri";
 function globalFunction(){
    function outerfunction(){
        outrVariable = 'Hey Srikanth'
        function innerFunction() {
            var innerVariabl = "Gandasiri Srikanth";
            console.log("innerVariabl", innerVariabl);  // It will find inside and print          
            console.log("outrVariable", outrVariable); // it will search inside function if not avaliable it will move to parent function and check these variable are avaaliable if it avaliable it will show           
            console.log("globalObj", globalObj); // it will search inside function if not avaliable it will move to parent function and check these variable are avaaliable if it avaliable it will show   if not will move to it's parent global and if it avaliable then it will show ifnot show the error          
        }
        innerFunction();
    }
            outerfunction();
 }
 globalFunction();

 var count =10;

    function globalCount() {
        console.log(count, " globalCount");
        var count =20;
        console.log(count, " globalCount After");
        function outerCount() {
            var count2 = 20 + count;
            console.log(count2 , count, "from counter outer");
            function innserFunction() {
                var counnt2 = 30 + count;
                console.log(counnt2, count, "Inner"); 
            }
            innserFunction();
        }
        outerCount();        
    }

    globalCount();
    console.log(count);
    