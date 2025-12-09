import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = await User.findById(decoded.userId).select("-password");
    next();
  } catch (err) {
    console.error("Auth Middleware Error:", err);
    res.status(401).json({ message: "Token is not valid" });
  } 
};

export const adminRoute = (req, res, next) => { 
    if (req.user && req.user.role !== "admin") {
     next();
    } else {
     return res.status(403).json({ message: "Access denied, admin only" });
    }
    
};
