const User = require("../models/user");
const Order = require("../models/order");

// place order
exports.orderPlace = async (req, res) => {
  try {
     console.log("USER ID:", req.params.id);
    console.log("ORDER BODY:", req.body); 
    const { id } = req.params;
    const { order } = req.body; // order should be array of books

    let orderIds = [];

    for (const orderData of order) {
      // create new order
      const newOrder = new Order({
        user: id,
        book: orderData._id,
      });

      const orderDataFromDb = await newOrder.save();
      orderIds.push(orderDataFromDb._id);

      // save order ref in user
      await User.findByIdAndUpdate(id, {
        $push: { orders: orderDataFromDb._id },
      });

      // clear cart (if you have cart array)
      await User.findByIdAndUpdate(id, {
        $pull: { cart: orderData._id },
      });
    }

    return res.status(200).json({
      success: true,
      message: "Orders placed successfully",
      orderIds,
    });
  } catch (error) {
    console.error("Order placement failed:", error);
    res.status(500).json({
      success: false,
      message: "Could not place order",
    });
  }
};

//get order history of perticular user
exports.getOrderHistory=async(req,res)=>{
   try{
       const { id } = req.query; 
        const userData=await User.findById(id).populate({
        path:"orders",
        populate:{path:"book"}
       })
       if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
       const ordersData=userData.orders.reverse()
       return res.status(200).json({
      success: true,
      data:ordersData
    });
    }catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  }
   
}

//get all order ==by admin can see

exports.getAllOrders=async(req,res)=>{
try{ 
    const userData=await Order.find()
    .populate({
        path:"book"
    })
    .populate({
       path:"user"  
    })
    .sort({createdAt: -1})
    return res.status(200).json({
      success: true,
      data:userData
    });
    }catch (error) {  
    console.error(error);
    res.status(500).json({
      success: false,
      message: "error occured",
    });
  
}
}

//update order by admin

exports.updateOrderbyAdmin=async(req,res)=>{
    try{
        const {id}=req.params
        await Order.findByIdAndUpdate(id,{status: req.body.status},{ new: true })
        return res.status(200).json({
      success: true,
      // data:ordersData
      message:"updated"
    });
    }catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "error occured",
    });
    }
}
