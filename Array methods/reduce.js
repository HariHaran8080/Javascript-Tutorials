// let arr=[10,2,3,5,6,7]

// let totalVal=0;

// for(let i=0;i<arr.length;i++)
// {
//     totalVal=totalVal+arr[i]
// }

// console.log(totalVal);

// let totalVal1=arr.reduce((acc,cEle,index,arr)=>{return acc+cEle},0)
// console.log(totalVal1);

let employee=[
    {employee_Name:"edwin",salary:1000},
    {employee_Name:"kavin",salary:10000},
    {employee_Name:"suresh",salary:20000},
    {employee_Name:"amal",salary:21000},
]

let caltotalsalary=employee.reduce((acc,ele,index,arr)=>{return acc+ele.salary},0)
console.log(caltotalsalary);


