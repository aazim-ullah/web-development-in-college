// //Types of data type
// //String
// //object
// //Boolean
// //Symbol
// //Number
// //Bigint
// //Null
// //Undefined



// //1. let mean
// let age = 30;
// let firstName = "john";
// let address = "27th Main road, HSR Layout"




// //2. console and use of === and typeof
// let person = {
//     firstName: "John",
//     age: "30",
//     address: "27th Main road, HSR Layout"
// }
// console.log(typeof address)
// console.log("11" === 11)




// //3. symbol
// let a = Symbol("1")
// let b = Symbol("1")
// console.log(a == b)
// console.log(a === b)




// //4. undefined typeof
// let person;
// console.log(typeof person); //Will give undefined because we never assined the value

// let person2 = null;
// console.log(typeof person2);




// //5. greater no between 2
// let x= 2;
// let y= 5;
// console.log(x || y)
// console.log(xy)
// // if (x < y) {
//     console.log(y , "is greater")
// }
// else if (y > x) {
//     console.log(x, "is greater")
// }
// else {
//     console.log(x,"and",y,"are equal")
// }
// for (x=0; x<y; x++){
//     console.log(x)
// }




// //6. preincrement and post increment
// for (let x=0; x<10; x++){
//     for(let y=0; y<5; y++)
//         console.log("Hello")
//     console.log("__")
// }




// //7. password
// let password = 4321;
// while (password ) {
//     console.log("Please enter pass");
// }




// //8. print multiple time hello everyone while post increment
// let x = 0;
// do {
//     console.log("Hello everyone");
//     x++;
// }
// while (x != 10) ;




// //9. print 1 to 10
// for (let x = 0; x<=10; ++x) {
//     console.log(x)
// }




// //10. print number form 20 to 1
// let x = 20;
// while (x>0) {
//     console.log(x)
//     x--
// }




// //11. even number between 1 to 50
// for (let x = 1 ; x <= 50 ; x++)
//     if (x % 2 == 0) {
//         console.log(x)
//     }




// //12. odd number between 1 to 30 using while loop
// let x = 1
// while (x <= 30) {
//     if (x % 2 != 0)
//         console.log(x)
//     x++
// }




// //13. Take input and print multiplication table upto 10 




// //14. write a progarm to print numbers from 1 to 15 but skip all even numbers using continue
// let x = 1;
// while (x <= 15) {
//     if (x % 2 == 0) {
//         x++;
//         continue;
//     }
//     console.log(x);
//     x++;
// }




// //15. write a program to print numbers from 1 to 20 but skip all numbers which are divisible by 3 using continue
// let y = 1;
// while (y <= 20) {
//     if (y % 3 == 0) {
//         y++;
//         continue;
//     }
//     console.log(y);
//     y++;
// }       




// //16. function default value
// function sum(a,b=4){
//     return a+b;
// }
// console.log(sum(2));// if b has no def value use 2,4





// //17. undefined use in function 
// function sum(a=5,b=4){//function declearation
//     return a+b;
// }
// console.log(sum(undefined,6)); //to use default value for a we use undefined b value is changed 4 to 6





// //18. function expression
// let mul=function(a,b){return a*b};
// console.log(mul(2,3));




// //19. function name no argument
// function sum(a,b){
//     return a+b
// }
// console.log(sum());
// console.log(sum);
// console.log(sum(2,3))




// //20. callback function
// function callback(){
// console.log("i am call back function")
// }
// function higherorderfunction(func){
// console.log("i am higher order fuction")
// func();
// }

// higherorderfunction(callback);




// //21. 
// let x;
// x=10;
// console.log(x);

// const y = 30;
// console.log(y);

// var z= 50;
// console.log(z);




// // //22. build a train ticket
// const passenger ="amit", train= "rajdhani express";
// const seat= "B2-34", fare= 1450;

// console.log(`dear ${passenger} , seat ${seat} on ${train} is confirmed. \nFare paid: ₹${fare} (include ₹${(fare*0.05).toFixed(1)})`)




// //23.building logic and use of ``
// let name="john";
// let price=undefined;// if using null the output is 0
//              //if undefined is used in price it will consider as default value of price 
// let quantity=7;
// function calCost(price=30,quantity=5){//assigning default value to avoid NaN
//     return price*quantity;
// }
// console.log(`the total cost is ${calCost(price,quantity)}`)




// //24. function for cabbooking 
// function bookcab(pickup,drop,type="mini", passengers=1){
//     return `booking a ${type} from ${pickup} to ${drop} for ${passengers} passenger`
// }
// console.log(bookcab("magestic","airport",undefined,1))




//25. array
// function xyzwer(a,b,...arg){//use ...arg or ..xyzqw it is use if a+b is use and in print gives 20,12,13 here no one takes 13 it is unused 
//     return 
// }
// console.log(xyzwer(12,32,12,31))




//26.
let student={
    name:"hoosh me aao"
    age:49
    grade:"A"
    item:["books","pen","copy"]
    address:{
        street:"27th main road"
        city:"banglore"
        state:"karnataka"
    }
}