import dotenv from "dotenv";
dotenv.config()
import jwt from "jsonwebtoken";
import BlacklistedToken from "../../Model/BlacklistedToken.js";

export const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers["authorization"]?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    // Check blacklist
    const blacklisted = await BlacklistedToken.findOne({ token });
    if (blacklisted) {
      return res
        .status(403)
        .json({ error: "Token has been revoked. Please login again." });
    }

    // Verify JWT
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err)
        return res.status(403).json({ error: "Invalid or expired token" });
      req.user = decoded;
      req.token = token; // Store token for logout
      next();
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
