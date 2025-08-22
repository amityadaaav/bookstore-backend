// लेकिन role-based authorization (RBAC) के लिए आपको एक extra middleware चाहिए होगा जो check करे कि user का role allowed roles में है या नहीं।

const jwt = require("jsonwebtoken");

const auth = (roles = []) => {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>
      if (!token) return res.status(401).json({ message: "No token provided" });

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; 

      // ✅ Role check
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      next();
    } catch (error) {
      res.status(401).json({ message: "Invalid or expired token" });
    }
  };
};

module.exports = auth;




// // आपका middleware अभी सिर्फ auth (authentication) कर रहा है, मतलब ये verify कर रहा है कि token valid है या नहीं और उसमें से user की info निकाल रहा है।
// const jwt = require("jsonwebtoken");

// exports.auth = (req, res, next) => {
//   try {
//     // 1. Token निकालो (Header या Cookie से)
//     const token =
//       req.cookies.token ||  // अगर cookie में है
//       req.header("Authorization")?.replace("Bearer ", ""); // अगर header में है

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "No token provided, authorization denied"
//       });
//     }

//     // 2. Token verify करो
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = decoded; // user info request में डाल दो
//       next(); // आगे route चलने दो
//     } catch (err) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid or expired token"
//       });
//     }
//   } catch (error) {
//     console.error("Auth Middleware Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server Error in Auth"
//     });
//   }
// };
