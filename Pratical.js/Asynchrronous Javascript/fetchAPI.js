// fetch("https://fakestoreapi.com/users")
//   .then((response) => {

//     if(!response.ok)
//     {
//         throw new Error('Data Not Found')

//     }
//     else{

//         return response.json();
//     }

//   })
//   .then((data) => {
//     console.log(data);
//   })

//   .catch((error)=>{console.log(error.message);
//   })

async function fetchData()
{

    try
    {
        let response=await fetch("https://fakestoreapi.com/users",{
            method :"GET"
        })

        if(!response.ok)
        {
           throw new Error("Data Not Found")
        }

        let data=await response.json()

        console.log(data[2]);

    }

    catch(error){

        console.log(error.message);

    }
}

fetchData()//12.27.00
