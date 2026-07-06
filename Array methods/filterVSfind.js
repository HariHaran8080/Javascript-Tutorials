let employee=[
    {employee_Name:'Kesvan',salary:10000},
    {employee_Name:'Srini',salary:20000},
    {employee_Name:'Yuvan',salary:35000},
]
let allfilered=employee.filter((val,index,array)=>{
    console.log(index);
    return val.salary>20000

    
    
})
// let allfilered=employee.filter(val=>val.salary>20000).fill()
console.log(allfilered);

let filteredDataByfind=employee.find((val,index,array)=>{
       console.log(index);
    return val.salary>10000
 
    
})
 console.log(filteredDataByfind);
