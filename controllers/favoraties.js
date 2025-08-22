const User = require("../models/user");

exports.addBookFavoraties = async (req, res) => {
  try {
    const { id, bookid } = req.body;   // <-- get from body instead of params

    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // check if book already in favorites
    const isBookFavorite = userData.favorites.includes(bookid);

    if (isBookFavorite) {
      return res.status(200).json({
        success: true,
        message: "Book already added",
      });
    }

    // Add book to favorites
    await User.findByIdAndUpdate(
      id,
      { $push: { favorites: bookid } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Book added in favorites",
    });

  } catch (error) {
    console.error("book not added:", error);
    res.status(500).json({
      success: false,
      message: "Could not add book in favorites",
    });
  }
};

//delete from favoraties

exports.deleteBookFavoraties = async (req, res) => {
  try {
    const { id, bookid } = req.body;   //  get from body 
    const userData = await User.findById(id);
    // check if book already in favorites
    const isBookFavorite = userData.favorites.includes(bookid);
    if (isBookFavorite) {
      await User.findByIdAndUpdate(id,{ $pull: { favorites: bookid } },{ new: true });
    }
    return res.status(200).json({
      success: true,
      message: "Book remove from favorites",
    });

  } catch (error) {
    console.error("book not remove:", error);
    res.status(500).json({
      success: false,
      message: "Could not remove book in favorites",
    });
  }
};

//get favoraties book for a perticular user


exports.getBookFavoraties = async (req, res) => {
  try {
    const { id } = req.query;   //  get from body 
    const userData = await User.findById(id).populate("favorites");
    const favoratiesBook= userData.favorites
     return res.status(200).json({
      success: true,
      data:favoratiesBook
    });

  } catch (error) {
    console.error("book not remove:", error);
    res.status(500).json({
      success: false,
      message: "Could not remove book in favorites",
    });
  }
};