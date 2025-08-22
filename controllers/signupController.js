const { default: mongoose } = require("mongoose")
const { findOne } = require("../models/book")
const user=require("../models/user")
const bcrypt=require("bcrypt")
exports.signup=async(req,res)=>{
    try{
       // fetch data from req.body
       const {username,email,password,address}=req.body

       //validate the all email and username
       const existingemail=await user.findOne({email})
       if (existingemail){
        return res.status(400).json({
            success:false,
            message:"email id already exist"
        })
       }
          const existinguser=await user.findOne({username})
       if (existinguser){
        return res.status(400).json({
            success:false,
            message:"username is already exist"
        })
       }
       
       //check data username and email should not be existing

       if(!username || ! email){
        return res.status(400).json({
            success:false,
            message:"this username and mailid is not registered"
        })
       }
       //password validation
        if (password.length<4){
            return res.status(400).json({
                success:false,
                message:"password length should be more than 4 length"
            })
        }
         //hashed paswsword
         let hashedPassword
         try{
             hashedPassword=await bcrypt.hash(password,10)
             console.log(hashedPassword)
         }catch(error){
             return res.status(400).json({
                message:"password not hashed"
             })
         }

        //save inside db
        const newUser=new user({username,email,password:hashedPassword,address})
        newUser.save()
        return res.status(200).json({
            success:true,
            message:`${username} registred succesfully`
        })
    }catch(error){
        console.error("❌ Signup error:", error); // ✅ print actual reason
        res.status(500).json({
        success:false,
        message:"couldnot registred"
    })

    }
}

//get user details 
const User = require("../models/user");

exports.getUserDetails = async (req, res) => {
  try {
    const userId = req.user.id; // user id se token came
    const user = await User.findById(userId).select("-password"); // password exclude 

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error(" Get user error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

//update address

exports.updateAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { address } = req.body;

    if (!address) {
      return res.status(400).json({
        success: false,
        message: "Address is required",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { address },
      { new: true } // updated user return karega
    ).select("-password");

    res.status(200).json({
      success: true,
      message: "Address updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(" Update address error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};


