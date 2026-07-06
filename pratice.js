// function is_plaindrome(str)
// {
//     const len=str.length;

//     for(let i=0;i<len/2;i++)
//     {
//         if(str[i]!==str[len-1-i])
//         {
//             return `Not a Plaindrome`;
//         }
//     }
//     return `It is a Plaindrome`;
// }
// const str1=`madam`;
// const str2=`nurse`;
// const str3=`wow`;

// console.log(is_plaindrome(str1));
// console.log(is_plaindrome(str2));
// console.log(is_plaindrome(str3));

// let pizzaOrder=new Promise((resolve,reject)=>{
// let pizzaReady=false;
// if(pizzaReady)
// {
//     resolve('pizza is ready');
    
// }
// else{
//     reject('error');
    
// }
// })
// pizzaOrder
// .then(message=>console.log(message))
// .catch(error=>console.log(error))
// async function getdata() {
// console.log(`fetchning data⌛....`);
// let response=await fetch("https://jsonplaceholder.typicode.com/users/1");
// let data=await response.json()
// console.log(`UserName:`,data.name);
// console.log(`UserId:`,data.email);
// }
// getdata()







