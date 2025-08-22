
const cors = require("cors");
const express=require("express")
const app=express()  
require("dotenv").config(); 
const PORT=process.env.PORT || 4000
 
const cookieParser = require("cookie-parser");
app.use(cookieParser());
app.use(cors());
//midddleware 
app.use(express.json()); 
const userRoutes=require("./routes/users")
app.use("/api/v1",userRoutes)

   
//start server
app.listen(PORT,()=>{
    console.log("server started") 
})
//connect with DB 
const dbConnect=require("./config/database")
dbConnect()      