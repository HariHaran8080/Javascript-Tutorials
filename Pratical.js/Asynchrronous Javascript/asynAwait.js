//Asny await --> try , catch

// even though it is asynchronous operation i can change it by using " await "

let newPromise = new Promise((resolve, reject) => {
    let dataReceieved=false;
    if(dataReceieved)
    {
        resolve('data fetched successfully')
    }
    else{
        // reject("data not found")
        throw new Error("Search Proper Data")
    }
})

//await ---> Handles only resolve , Then What abt reject . for that purpose we r using try , catch

async function executePromise() {
    
    try{
    let message=await newPromise

    let newmessage=await newPromise

    console.log(message);

    console.log(` Next Message: ${newmessage}`);
    
    
}
catch(error)
{
    console.log(error.message);
  
}
finally{
    console.log("end");//
    
}

}

executePromise();

console.log("last");//11.55.20



