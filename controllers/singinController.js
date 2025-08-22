const User=require("../models/user")
const bcrypt=require("bcrypt")
const jwt = require("jsonwebtoken");

exports.signIn=async(req,res)=>{
    try{
        //fetch data
        const {email,password}=req.body
        //validate email and password
        if (!email || !password){
            return res.status(400).json({
                success:false,
                message:"please fill carefully"
            })
        }
        //check user is registered or not 
        let exitUser=await User.findOne({email})
         if(!exitUser){
            return res.status(400).json({
                success:false,
                message:"you are not registered please signup first"
            })
         }
        
         //create payload
         const payload={
                email:exitUser.email,
                id:exitUser._id,
                role:exitUser.role

         }

         //verify password and generate JWT
             const isMatch = await bcrypt.compare(password, exitUser.password);
         if(!isMatch){
             return res.status(400).json({
                success:false,
                message:"password is wrong"
            })
         }
         //generate token 
         let token=jwt.sign(payload,process.env.JWT_SECRET,
            {
                expiresIn:"2h"
            }
         )
        console.log(exitUser)
        exitUser.token=token,
        console.log(exitUser)
        exitUser.password=undefined

        //create cookies
      res.cookie("token", token, {
      httpOnly: true,        // Cannot be accessed via JS
      secure: process.env.NODE_ENV === "production", // true in production (HTTPS)
      sameSite: "strict",    // Prevent CSRF
      maxAge: 60 * 60 * 1000 // 1 hour in ms
    });


         //success
          res.status(200).json({
                id:exitUser._id,
                role:exitUser.role, 
                token:token,
                success:true,
                message:"login successfully"
            })
    }catch(error){
    console.error("❌ Signup error:", error); // ✅ print actual reason
    res.status(500).json({
        success:false,
        message:"couldnot login"

    })

  }
}