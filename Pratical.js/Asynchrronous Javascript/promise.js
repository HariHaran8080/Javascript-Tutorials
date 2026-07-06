let newPromise =new Promise((resolve,reject)=>{

    let dataReceived = true;

    if(dataReceived)
    {
        resolve('Data Received')
    }
    else{
        reject('Data Not Received')
    }
})
newPromise.then((message)=>{
    console.log('Sucess: ' +message );
    return 'Next Sucess' + message
})
.then((nextMessage)=>{
console.log(nextMessage);
})

.catch((error)=>{
    console.log("Failure: " +error);
    
})
.finally(()=>{
    console.log("End");   
    
}) //11.36.20

// function fetchProfile(sucesscallBack,errorCallback)
// {
//     let dataReceived = true; 
//     if(dataReceived)
//     {
//         sucesscallBack(`Data Received`)
//     }
//     else{
//         errorCallback(`Data Not Received`)
//     }
// }
// fetchProfile((message)=>{
//     console.log(message);

//     fetchProfile((nextMessage)=>
//         {
//         console.log("Next Message:" + nextMessage);
        
//         },
//     (nexterror)=>{
//         console.log("Next Error:" +nexterror);
        
//     })
// },
// (error)=>{
//     console.log(error);
    
// })