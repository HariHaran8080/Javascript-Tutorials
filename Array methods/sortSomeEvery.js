// let arr=[10,5,20,40,30,50] // asecnding a-b

// let newarr=arr.sort((a,b)=>{return a-b})

// // a-b => postive a>b =>swapping
// // a-b => negative a<b => no swapping
// console.log(arr);
// Descending 
// b-a => positive => swapping
// b-a => negative => no swapping

// let newarr=[10,20,30,1,4,true,"100"]

// let descendingsort=newarr.sort((a,b)=>{
//     return b-a
// })
// console.log(descendingsort);

// Some & Every

let arr1=[1,2,3,4,5]

let value = arr1.some((ele,index,arr)=>{
    return ele%2==0
})
console.log(value);
let value1 = arr1.every((ele,index,arr)=>{ // among the given arr if any arr ele%2!==0 means false
    return ele%2==0
})
console.log(value1);



