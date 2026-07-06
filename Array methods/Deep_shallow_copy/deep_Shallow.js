// we have the values of 2 objects it doesn't affect 

// let obj1 ={
//     name1:"mohanar",
//     role:"developer"
// }
// let obj2= { ...obj1}

// obj2.name1="guna";

// console.log(obj1,obj2);


// Shallow Copy

// let person ={
//     name1:"micheal",
//     role:"content creator",
//     hobbies:{
//         cricket:"t20 player",
//         football:"60 mins"
//     }
// }

// let person2= { ...person, hobbies :{ ...person.hobbies} }

// let newObj=JSON.parse(JSON.stringify(person )
// )

// person.role ="business man";

// person.hobbies.cricket ="ODI player"

// console.log(person , person2);


// console.log(newObj);

//Array - Shallow Copy

let arr=[1,2,3,[4,5,6]]

let arr1=[ ...arr]

// Deep copy

let newArr= JSON.parse(JSON.stringify(arr))

arr[0] ='one';
arr[3][0]="four"


console.log(arr,arr1);
console.log(newArr);



