let button1 = document.getElementById("listner");
let button2=document.getElementById("handler");
// console.log(button1);

button1.addEventListener("click", function(){
    console.log("first listner");
    
})
button1.addEventListener("click", function(){
    console.log("Second listner");
    
})

// In the even handler we can't use multiple function 

button2.onclick=function()
{
    console.log("Third Handler");
}


button2.onclick= function()
 {
    console.log("Four Handler");
    
 }
// 14.38.16

let mouse_over=document.querySelector("img");
mouse_over.addEventListener("mouseover",function()
{
    mouse_over.src="speed.jpeg"
})