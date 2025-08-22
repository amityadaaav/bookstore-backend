const mongoose=require("mongoose")
const LoginSchema=new mongoose.Schema(
    {
        username:{
            type:String,
            required:true
        },
        password:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true,
            unique:true
        },
        mobileNo:{
            type:Number,
            required:false,
            default:""
        },
        role:{
            type:String,
            enum:["admin","user"],
            default:"user"
        },
        address:{
            type:String,
            required:true,
            
        },
        avatar:{
            type:String,
            required:false,
            default: "https://www.w3schools.com/howto/img_avatar.png"
            
        },
        favorites:[{
            type:mongoose.Types.ObjectId,
            ref:"book"
            
        }],
        cart:[{
            type:mongoose.Types.ObjectId,
            ref:"book"
            
        }],
        orders:[{
            type:mongoose.Types.ObjectId,
            ref:"order"
            
        }],
        
    }, { timestamps: true }
)

module.exports = mongoose.model("user", LoginSchema);

