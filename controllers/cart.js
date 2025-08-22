const User = require("../models/user");

exports.addBookcart = async (req, res) => {
  try {
    const { id, bookid } = req.body;   // <-- get from body instead of params

    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // check if book already in cart
    const isBookcart = userData.cart.includes(bookid);

    if (isBookcart) {
      return res.status(200).json({
        success: true,
        message: "Book already added",
      });
    }

    // Add book to cart
    await User.findByIdAndUpdate(
      id,
      { $push: { cart: bookid } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Book added in Cart",
    });

  } catch (error) {
    console.error("book not added:", error);
    res.status(500).json({
      success: false,
      message: "Could not add book in cart",
    });
  }
};

//delete from cart

exports.deleteBookcart = async (req, res) => {
  try {
    const { id, bookid } = req.body;   //  get from body 
    const userData = await User.findById(id);
    // check if book already in cart
    const isBookcart = userData.cart.includes(bookid);
    if (isBookcart) {
      await User.findByIdAndUpdate(id,{ $pull: { cart: bookid } },{ new: true });
    }
    return res.status(200).json({
      success: true,
      message: "Book remove from cart",
    });

  } catch (error) {
    console.error("book not remove:", error);
    res.status(500).json({
      success: false,
      message: "Could not remove book in cart",
    });
  }
};

//get cart book for a perticular user


exports.getBookcart = async (req, res) => {
  try {
    const { id } = req.query;   //  get from body 
    const userData = await User.findById(id).populate("cart");
    const cartBook= userData.cart
     return res.status(200).json({
      success: true,
      data:cartBook
    });

  } catch (error) {
    console.error("book not remove:", error);
    res.status(500).json({
      success: false,
      message: "Could not remove book in cart",
    });
  }
};