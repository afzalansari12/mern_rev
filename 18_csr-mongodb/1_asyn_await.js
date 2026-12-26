let url = `https://catfact.ninja/fact`;

function fetchRequest(){
    fetch(url)
    .then((res)=>res.json())
    .then((res)=>{
        console.log(res);
    })
    .catch((err)=>{
        console.log(err);
    });
}

async function getFacts(){
    try{
        let response = await fetch(url);
        let data = await response.json();
        console.log("asyn",data);
    }catch(err){
        console.log(err);
    }
}
getFacts();

console.log("Running Here");