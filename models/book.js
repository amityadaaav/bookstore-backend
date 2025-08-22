const mongoose=require("mongoose")
const bookSchema=new mongoose.Schema(
    {
        title:{
            type:String,
            required:true
        },
        author:{
            type:String,
            required:true
        },
        price:{
            type:Number,
            required:true,
        
        },
        desc:{
            type:String,
            required:true
        },
        language:{
            type:String, 
            default:"user"
        },
        url:{
            type:String, 
            default:"user"
        },
        
        
        
    }, { timestamps: true }
)

module.exports = mongoose.model("book", bookSchema);

