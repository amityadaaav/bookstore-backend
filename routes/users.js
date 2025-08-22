const express = require("express");
const router = express.Router();
const { signup } = require("../controllers/signupController");
const { signIn } = require("../controllers/singinController");
const { addBook,updateBook ,deleteBook,getBook,getBook4,getidBook} = require("../controllers/books");
const {addBookFavoraties,deleteBookFavoraties,getBookFavoraties}=require("../controllers/favoraties")
const {addBookcart,deleteBookcart,getBookcart}=require("../controllers/cart")
const{orderPlace,getOrderHistory,getAllOrders,updateOrderbyAdmin}=require("../controllers/orders")
const { getUserDetails, updateAddress } = require("../controllers/signupController");

const auth = require("../middleware/auth");

router.post("/signup", signup);
router.post("/signin", signIn);

router.get("/getuserdetail", auth(), getUserDetails); // Get user details
router.put("/update-address", auth(), updateAddress); // Update address

//  Protected route (any logged-in user)
router.get("/profile", auth(), (req, res) => {
  res.json({ message: `Welcome ${req.user.role}`, user: req.user });
});

//  Only Admin can access
router.get("/admin", auth(["admin"]), (req, res) => {
  res.json({ message: "Welcome Admin" });
});
// Only Normal User can access
router.get("/user", auth(["user"]), (req, res) => {
  res.json({ message: "Welcome User" });
}); 

// add-book aoi
router.post("/addbook", auth(["admin"]), addBook);
router.put("/updateBook/:id", auth(), updateBook);
router.delete("/deleteBook/:id", auth(), deleteBook);

// public api
router.get("/getBook", getBook);
router.get("/getBook4", getBook4);
router.get("/getidBook/:id",getidBook);
// Favoraties api
router.put("/addBookFavoraties", auth(), addBookFavoraties);
router.put("/deleteBookFavoraties", auth(), deleteBookFavoraties);
router.get("/getBookFavoraties", auth(), getBookFavoraties);

// cart api
router.put("/addBookcart", auth(), addBookcart);
router.put("/deleteBookcart", auth(), deleteBookcart); 
router.get("/getBookcart", auth(), getBookcart);

//order api
router.post("/orderPlace/:id", auth(), orderPlace);
router.get("/getOrderHistory", auth(), getOrderHistory);
router.get("/getAllOrders", auth(), getAllOrders);
router.patch("/updateOrderbyAdmin/:id", auth(), updateOrderbyAdmin);

module.exports = router; 
   