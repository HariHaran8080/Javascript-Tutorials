// selecting elements
let el=document.getElementById("title");
console.log(el);

const task=document.getElementById("heading");
console.log(task);

// --------------------------------------------//

// Changing text

el.textContent = "Good morning";

let para=document.getElementById("message");
console.log(para);
para.textContent="Learning Dom"

//-----------------------------------------------//

// Changing Styles

el.style.color="crimson"

el.style.fontSize="40px";
el.style.backgroundColor="aqua";
el.style.padding="10px 5px 5px 10px";
el.style.borderRadius="10px"

let elo=document.getElementById("aw");
console.log(elo);
elo.style.color="brown";
elo.style.fontSize="50px";
elo.style.backgroundColor="yellow";

//----------------------------------------------//

// Button Click

let btn=document.getElementById("btn");
btn.onclick=function()

{
    alert("Button Clicked");
};

let btn1=document.getElementById('btn1');
btn1.onclick=function()
{
  btn1.textContent = "welcome to DOM";
  console.log(btn1);
};

// ----------------------------------------------//

// Reading Input

let input=document.getElementById("name");
let btn2=document.getElementById('btn2');
btn2.onclick=function(){
console.log(input.value);
};

// --------------------------------------------//

//  Creating Elements

let par = document.createElement("p");
par.textContent = "kingpin defeats spiderman as well as deadpool";
console.log(par);


let btn3=document.getElementById("btn3");

btn3.onclick=function()
{
    let par = document.createElement("p");
    par.textContent = "kingpin defeats spiderman as well as deadpool";
    console.log(par);
}

//-------------------------------------------------------------------------//

// Manipulating attributes

let img=document.getElementById("image");
// image.src="bk.jpg"

//----------------------------------------------//




















