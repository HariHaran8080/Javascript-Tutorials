let apra=document.getElementById("task");
console.log(apra.parentElement);

let nome=document.querySelectorAll("p")
console.log(nome.className);

// Query Selector 

// const myItems=document.querySelector(".more");
// myItems.innerHTML="u have beeb chnaged";

// Query Selector All

// const y=document.querySelectorAll("p");
// y[1].innerHTML="Gonner";

//Events

const btn=document.getElementById("mybtn");
btn.addEventListener("click",function()
{
    document.getElementById("demo").innerHTML= Date();
    console.log(demo);
    
});

// Mouseover and Mouseout events

const box=document.getElementById("list");

box.addEventListener("mouseover",()=>
{
    box.innerHTML="u rover"
})
box.addEventListener("mouseout",()=>
{
    box.innerHTML="u rover"

})

