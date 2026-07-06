function outerFunction() {
  let secret = "I love pizza!";  
  function innerFunction() {
    console.log(secret);  
  }

  return innerFunction;
}

let myClosure = outerFunction(); t
myClosure(); 
