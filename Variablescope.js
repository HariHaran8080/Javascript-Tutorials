function add(callback,a,b)
{
    callback(12,12)
    console.log(a+b);
    
}
function subtract(num1,num2)
{
    console.log(num1+num2);
    
}
add( subtract,20,30 )