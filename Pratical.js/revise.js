// Recollecting the topics of javascript :

// //Higher order function

// function function1()
// {
//     console.log("hello i am higher order function");
    
// }
// function function2()
// {
// console.log('i am call back function ');

// }
//var a
//  console.log(a);
//  var a=10;
// sayhello()

// function sayhello()
// {
//     console.log("hi bro");
    
// }
//  function add(a)
//  {
//     return function (b)
//     {
//         return function (c)
//         {
//             console.log(a+b+c);
            
//         }
//     }
//  }
//    add(10)(20)(30)

// let carry1=add(100)//carry1
// let carry2=carry1(200)//--> carry2
// carry2(300)//carry3

//  (function (Username,Userage)
//  {
//     console.log("self invoked function" , Username+ Userage);
    
//  })('kesavan',13)

// function outerfunction()
// {
//    let secret='I Love to code';

// function innerfunction()
// {
//    console.log(secret);
   
// }return innerfunction()

// }
// outerfunction()

// function*simplegenerator()
// {
//    yield 'item 1',
//    yield 'item 2',
//    yield 'item 3';
// }
// const callgenerator=simplegenerator()
// console.log(callgenerator.next().value);
// console.log(callgenerator.next().value);
// console.log(callgenerator.next().value);

// function * fetch_large_data()
// {
//    let id=1;
//    while(id<1000)
//    {
//       yield  'data for' +  (id) ;
//       id++
//    }
// }
// const fetch=fetch_large_data()
// console.log(fetch.next().value);
// Array
// const flavaours=["vanilla",'Strawberry','blackcurrent','pista']
// console.log(flavaours);

// console.log(flavaours[0]);
// console.log(flavaours[1]);
// console.log(flavaours[2]);
// console.log(flavaours.length);
// console.log(flavaours.length-1);
// Array constructor
// let newArray=new Array()
// newArray[0]="first";
// newArray[1]="second";
// newArray[2]="third";
// console.log(newArray);
// console.log(newArray.length);
// object
// let user={
//    UserName:"Srini",
//    Age:21,
//    id:"abc@gmail.com"
// }
// console.log(user.UserName,user.Age,user.id);
// let user={
//    username:'sachin',
//    age:22,
//    geneder:"male",
//    id:"acv@gmail.com",
//    eat:function()
//    {
// console.log("i am gonna eat now");
// return 'icecream'
// }
// }
// console.log(user.username);
// let icecreamtype=eatfunction()
// console.log(icecreamtype);
// Shorthand assigned property

// let username="vinoth";
// let age=21;
// let dynamicProp="employeeid";
// let person={
//    username,
//    age,
//    [dynamicProp]:"IFSC0010"
// }
// console.log(person.username,person.age);
// console.log(person[dynamicProp]);

// for loop

// for(let i=1;i<=5;i++)
// {
//    console.log(i);
// }
// String

// let str="javascript";
// for(let i=0;i<str.length;i++)
// {
//    console.log(str[i]);
// }
//  for - of loop

// let arr=[10,20,30,40,50];

// for(let iterator of arr)
// {
//    console.log(iterator);
   
// }
// let str='javascript';
// for(let charr of str)
// {
//    console.log(charr);
   
// } we can use for of loop in function() , But not in object.

//  For- In 

// let person={
//    username:"Suresh",
//    age:21,
//    hobbies:["cricket","Football"],
//    family_details:{
//       total_family_members:5,
//       Sibilings:3
//    },
//    walk()
//    {
//       console.log('ms');
      
//    }

// }
// for (let key in person)
// {
// console.log(person[key]);

// }
 //Spread operator & rest operator
//Spread operator [...]
// let hobbies=['Cricket','Football','Basketball']
// let hobbies2=['Hockey','Baseball']
// let newArray=[...hobbies,...hobbies2]
// console.log(newArray);

// rest operator {...}

// let employee={
//    empId:"Iqqu123",
//    emp_Name:'syed',
//    emp_role:'digital marketing'
// }
// let team2={...employee , emp_Id:'IFSC0013',emp_salary:2000,team_design:"developer"}
// console.log(team2);

//Rest parameter

// function restparam(...arr)
// {
//    console.log(arr);
   
// }restparam(1,2,3)

// Destructing 
//normal destructuring
// let arr=[10,20,30,40]
// let fval=arr[0]
// console.log(fval);

// let arr=[10,20,30,40]
// let [a,b,c,d]=arr
// console.log(a);

//Destructing spread operpator when nested loop occurs:

// let arr1=[1,2,3,[10,20,30,40]]
// let [a,b,c,[a1,a2,a3,a4]]=arr1;
// console.log(a,c[a1,a3]);


// Array method

// let arr=[10,20,30,40,50]
// let poppedvalue=arr.pop()
// console.log(poppedvalue);
// console.log(arr.length);
// let newmethod=arr.unshift(60)
// console.log(newmethod);
// console.log(arr);
// let removeelement=arr.shift()
// console.log(removeelement);
// console.log(arr);
// let pushval=arr.push(50)
// console.log(pushval);
// console.log(arr);
// let arr1=[10,20,30,40,50]
// let sliveval=arr1.slice(0,3);
// console.log(sliveval);
// let sliveval2=arr1.slice(1,2);
// console.log(sliveval2);
// let arr=[10,20,[30,40,[50,60]]]
// let newarr=arr.flat(Infinity);
// console.log(newarr);
// let arr=[10,20,30,40,50]
// let newarr=arr.fill(100);
// console.log(newarr);
// let arr=[50,40,30,20,10]
// let arr1=[7,5,6,3,4,1,2]
// console.log(arr.sort());
// console.log(arr1.sort());
// console.log(arr.includes(70));

// For Each

let fruits=['apple','banana','muskmelon','watermelon']

// fruits.forEach(pinfruit)

// function pinfruit(currentElement,index,totalarray)

// {
// console.log(currentElement ,index,totalarray);
// }

// fruits.map(function(currentElement,index,totalarray)
// {
// console.log(currentElement,index,totalarray);

// })

let newArr=fruits.forEach((currentelemnet)=>{
    console.log(currentelemnet.toUpperCase());
    
    return currentelemnet
})
 console.log(newArr);

let newArr1=fruits.map((currentelemnet,index)=>{
    return {id:index+1,friuts:currentelemnet}
})
console.log(newArr1);


























