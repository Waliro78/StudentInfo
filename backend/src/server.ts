


import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv"
import studentRoute from "./route/route";
import cors from "cors";




// create express app
const app = express();

//dotenv config
dotenv.config()

const PORTNUM = process.env.PORT;
const DBCONNECTION = process.env.DBSTRING

//


//middleware
app.use(cors())

app.use(express.json());

app.use('/uploads',express.static('uploads'))

app.use("/user",studentRoute);

//connect with database 
mongoose.connect(`${DBCONNECTION}`).then(function(){
    console.log(`Connection with Database is successfull and`)
    //app listening on port 5000
    app.listen(5000, function(){
        console.log(`Server is up and running on port ${PORTNUM}`)
    })
}).catch(function(error){
    console.log(` Something went wrong ${error.message}`)
})















