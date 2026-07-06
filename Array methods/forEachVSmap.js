let fruits=[`apple`,`watermelon`,`Muskmelon`,'bannana']
// fruits.forEach(printfruits)

// function printfruits(currentElement,index, totalArray)
// {
//     console.log(currentElement,index,totalArray);
    
// }

// fruits.map(function(currentElement,index,totalArray){

//     console.log(currentElement,index,totalArray);
    

// })
// let newArr=fruits.forEach((cElement)=>{
//     console.log(cElement.toUpperCase());
    
//     return cElement
// })
// console.log(newArr);


// let newArr1=fruits.map((cElement,index)=>{
//     // return cElement
//     return {id:index+1,fruit:cElement}
// })
// console.log(newArr1);
// chaining method

// let newArr=fruits.map((cEle)=>cEle.toUpperCase()).sort()
// console.log(newArr);
// let newArr1=fruits.forEach((cEle)=>cEle.toUpperCase()).sort().fill("123")
// console.log(newArr1);

// condition based statement

let newArr3=fruits.map((cEle)=>{return cEle=="apple"})
console.log(newArr3);

fruits.forEach(val=>console.log(val=='apple'));




