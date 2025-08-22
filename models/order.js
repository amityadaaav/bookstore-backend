const mongoose=require("mongoose")

const orderSchema=new mongoose.Schema({

    user:{
         type:mongoose.Types.ObjectId,
                    ref:"user"
    },
    book:{
         type:mongoose.Types.ObjectId,
                    ref:"book"
    },
   status: {
               type: String,
               default: "order placed",
               enum: ["order placed", "delivered", "cancelled", "out for delivery"]
}

},{timestamps:true}
);

module.exports=mongoose.model("order",orderSchema)