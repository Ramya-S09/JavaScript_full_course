// //ternary operator
// let age = 20;
// let canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
// console.log(canVote);

// //switch statement
// let day = 3;
// let dayName;    
// switch (day) {
//     case 1:
//         dayName = "Monday"; 
//         break;
//     case 2:
//         dayName = "Tuesday";

//         break;
//     case 3:
//         dayName = "Wednesday";
//         break;
//     case 4:
//         dayName = "Thursday";
//         break;
//     case 5:
//         dayName="friday";
//         break;
//     default:
//         dayName = "Weekend";
// }
// console.log(dayName);


// //String Methods
// let str="  Hello, World!  ";
// console.log(str.length);
// console.log(str.trim());    
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());
// console.log(str.indexOf("World"));  
// console.log(str.slice(2,7));
// console.log(str.replace("World", "JavaScript"));
// console.log(str.charAt(4));
// console.log(str.split(","));    
// console.log(str.startsWith("  He"));
// console.log(str.endsWith("!  "));
// console.log(str.includes("lo"));
// console.log(str.repeat(2));
// console.log(str.concat(" Welcome to JavaScript."));
// console.log(str.substr(2,5));
// console.log(str.search("World"));   
// console.log(str.padStart(20, "*"));
// console.log(str.padEnd(20, "-"));


// //logical operators
// let a = true;
// let b = false;  
// console.log(a && b); // AND operator
// console.log(a || b); // OR operator
// console.log(!a);     // NOT operator    

// //assignment operators =
// let c = 10;
// c += 5;
// console.log(c);
// c -= 3;
// console.log(c);
// c *= 2;
// console.log(c);
// c /= 4;
// console.log(c);
// c %= 3;
// console.log(c);
// c **= 2;
// console.log(c);
// c <<= 1;
// console.log(c);
// c >>= 1;
// console.log(c);
// //comparision operators
// let p = 10;
// let q = '10';
// console.log(p == q); //compare value
// console.log(p === q); //compare value and type
// console.log(p != q);
// console.log(p !== q);
// console.log(p > 5);
// console.log(p < 15);
// console.log(p >= 10);
// console.log(p <= 20);   

// //while loop
// let i = 1;
// while (i <= 5) {
//     console.log("While Loop Iteration: " + i);
//     i++;
// }   
// //do while loop
// let j = 1;
// do {
//     console.log("Do While Loop Iteration: " + j);
//     j++;
// } while (j <= 5);

// //for loop
// for (let k = 1; k <= 5; k++) {
//     console.log("For Loop Iteration: " + k);
// }


//functions in javascript
// function is a block of code that is reusable ,declare once ,you want reuse it
// function add(x,y)
// {
//     return x+y;
// }
// function sub(x,y)
// {
//     return x-y;
// }
// function mul(x,y)
// {
//     return x*y;
// }
// // let a=add(1,2);
// // let b=sub(2,1);
// // let c=mul(1,2);
// // console.log(a);
// // console.log(b);
// // console.log(c);

// function emailvalidation(email)
// {
//     if(email.includes("@"))
//     {
//         console.log("email is valid");
//     }
//     else
//     {
//         console.log("enter a valid email");
//     }
// }
// emailvalidation("Ramya@2004");



//variables *Local variable(inside the method)
        //  *Global variables(outside the method)

    //     let x=20;
    //     function variable(){
    //         x=30
    //         let y=50;
    //         console.log(y);
    //         console.log(x);
    //     }
    //    variable();
    //    console.log(x);
    //    console.log(y);//produce error because this is local variable


    //Array
    // fruits=["apple","banana","guva","oranga","grapes"];
    // console.log(fruits.length);
    // console.log(fruits[0]);
    // for(let i=0;i<fruits.length;i++)
    // {
    //     console.log(fruits[i]);
    // }
    // fruits[1]="pin apple";
    // console.log(fruits[1]);
    // fruits.push("mango");
    // console.log(fruits[fruits.length-1]);
    // console.log(fruits.pop());
    // console.log(fruits.length);
    // fruits.unshift("mango");
    // fruits.shift();
    // let index=fruits.indexOf("guva");
    // console.log(index);

    // for(let i of fruits) //for(int i : fruits)
    // {
    //     console.log(`fruits ${i} `);
    // }
    // fruits.sort().reverse();
    // for(let i of fruits) //for(int i : fruits)
    // {
    //     console.log(`fruits ${i} `);
    // }


    //Spread operator ... it seperate each element in the array it expand the each element

    // let numbers=[1,2,3,4,5];
    // let max=Math.max(numbers);
    // let max1=Math.max(...numbers);
    // let min=Math.min(...numbers);
    // console.log(max);
    // console.log(max1);
    // console.log(min);

    // let name="Bro code";
    // let sn=[...name];
    // console.log(sn);

    // for(let i of sn)
    // {
    //     console.log(i);
    // }
    // console.log(name[1]);


    // let fruits=["apple","orange","banana"];
    // let vegetables=["carrot","beans","brinjal"];
    // let foods=[...fruits,...vegetables];
    // console.log(foods);/

    //rest operator (the arguments are bunding into a sigle array);

    // function foods(... foods)//bunding the element send to an calling function
    // {
    //    console.log(foods);
    // }
    // let food1="pizza";
    // let food2="biriyani";
    // let food3="tomato rice";
    // foods(food1,food2,food3);


    // function combinestring(...names)
    // {
    //     let name=names.join(" ");
    //     console.log(name);
    //      let name1=names.join(".");
    //      console.log(name1);
    // }
    // combinestring("Ramya","ramana","are","sisters");

    //callback (a function is passed as an argument of another function )

    // function main(callback)
    // {
    //     console.log("this is main calling the function");
    //     callback();
    // }
    // main(leave);
    // function leave(){
    //     console.log("hello good morning");
    // }

//    let result;
//     function sum(callback,x,y)
//     {
//         result=x+y;
//         callback(result);
//     }
//     sum(display,2,3);
//     function display(result)
//     {
//         console.log(result);
//     }

// sum methods (Foreach,.filter,.reduce,.map)
 
// let nums=[1,2,3,4,5,6,7,8,9,10];
// let numbers=nums.filter(evennumbers);
// console.log(numbers);
// function evennumbers(element)
// {
//     return element%2===0;
// }
// let odd=nums.filter(oddnumbers);
// console.log(odd);
// function oddnumbers(element)

// {
//     return element%2 !==0;
// }

// let string=["apple","banana","orange","pin apple","guva"];
// let highletters=string.filter(highlengthletters);
// console.log(highletters);
// let lowletters=string.filter(lowlengthletters);
// console.log(lowletters);
// function highlengthletters(result){
//     return result.length>=6
// }
// function lowlengthletters(result){
//     return result.length<6
// }

//.reduce reduce the array elements into a single value
//sum of the element in the array
// let numbers=[1,2,3,4,5];
// let ans=numbers.reduce(sum);
// console.log(ans);
// function sum(add,element)
// {
//     return add+element;
// }

//maximum number in an array
// let numbers=[1,2,3,4,5];
// let ans=numbers.reduce(maximum);
// console.log(ans);
// function maximum(add,element)
// {
//     return Math.max(add,element);
// }

//settimeout function
// function hello(){
//     console.log("hiiii ramya");
// }
// setTimeout(hello(),3000);

//arrow function (it is an simplefiend version of the function)

const hello=function(){
    console.log("helllo");
}
hello();
const hii=(name)=>{
    console.log(`hiii fine ${name}`);
}
hii("ramya");