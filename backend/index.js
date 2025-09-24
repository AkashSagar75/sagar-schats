 const express = require("express");
 const database = require("./src/Config/db")
  const app =  express();
    const port = 5000

  const AuthApi = require('./src/Routes/Auth')   


 
   

database();
app.use(express.json());

app.use('/auth', AuthApi)




app.listen(port,(err)=>{
    if(err){
         console.log("Server  is not  running");

    }
    else{
         console.log("Server has been start and running");

    }
   })