const User=require("../models/user")
const jwt = require("jsonwebtoken");
const book=require("../models/book")



exports.addBook=async(req,res)=>{
    try{
        //check this auth is admin or not
        // const {id}=req.headers
        const user=await User.findById(req.user.id)
        if(user.role!=="admin"){
            return res.status(400).json({
                success:false,
                message:"you can't allow you are not admin"
            })
        }
        const addbook=new book({
            url:req.body.url,
            author:req.body.author,
            title:req.body.title,
            price:req.body.price,
            desc:req.body.desc,
            language:req.body.language,
        })
        await addbook.save()
        res.status(201).json({
            success:true,
            message:"book added succesfully"
        })

    }catch(error){
        console.error("book not added:", error); 
        res.status(500).json({
        success:false,
        message:"couldnot added"
        })} 
        }


        //update book
       
       exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;  // book id from URL
    const updatedBook = await book.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found", 
      });
    }

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: updatedBook,
    });
  } catch (error) {
    console.error("book not updated:", error);
    res.status(500).json({
      success: false,
      message: "could not update",
    });
  }
};


// delete book
 

exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;  // book id from URL
    const deleteBook = await book.findByIdAndDelete(id);

    if (!deleteBook) { 
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    } 

    res.status(200).json({
      success: true,
      message: "Book deleted successfully", 
      data: deleteBook,
    });
  } catch (error) {
    console.error("book not deleted:", error);
    res.status(500).json({
      success: false,
      message: "could not deleted",
    });
  }
};


//get all book
exports.getBook = async (req, res) => {
  try {
    // const {  } = req.body;  // book id from URL
    const getBook = await book.find().sort({createdAt:-1});

    if (!getBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      }); 
    }

    res.status(200).json({
      success: true,
      message: "Book fetched successfully", 
      data: getBook,
    });
  } catch (error) {
    console.error("book not fetched:", error);
    res.status(500).json({
      success: false,
      message: "could not fetched",
    });
  }
};


//get book latest 4

exports.getBook4 = async (req, res) => {
  try {
    const getBook4 = await book.find().sort({createdAt:-1}).limit(4);

    if (!getBook4) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book fetched successfully", 
      data: getBook4,
    });
  } catch (error) {
    console.error("book not fetched:", error);
    res.status(500).json({
      success: false,
      message: "could not fetched",
    });
  }
};

// get perticular book by id


exports.getidBook = async (req, res) => {
  try {
    const {id}=req.params

    const getidBook = await book.findById(id);

    if (!getidBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book fetched successfully", 
      data: getidBook,
    });
  } catch (error) {
    console.error("book not fetched:", error);
    res.status(500).json({
      success: false,
      message: "could not fetched",
    });
  }
}; 