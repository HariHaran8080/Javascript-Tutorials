let ele = document.querySelector("h1");
// ele.innerHTML="<p>Hi hi hi</p>";
// ele.className="bodyclass";
// ele.style.color="aqua";
console.log(ele);
let para=document.createElement('p');
para.textContent="lorem ipsum"
para.id="par";
ele.prepend(para)
console.log(para);

let mybtn=document.getElementById("btn");

document.addEventListener("keydown",(event)=>
{
   
    console.log(event.key);
    
});
// mybtn.addEventListener("mouseover",(event)=>
// {
//     mybtn.textContent="oruvella irukumo?";
//     console.log("hover");
    
// })
// mybtn.addEventListener("mouseout",(event)=>
// {
//     mybtn.textContent="Iruku";
//     console.log("mouse out");
    
// });
