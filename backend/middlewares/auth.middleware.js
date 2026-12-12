import jwt from "jsonwebtoken";
import { findUserById } from "../models/user.model.js";

export async function protect(req, res, next) {
  const [type, token] = (req.headers.authorization || "").split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      status: false,
      error: "Please log in",
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await findUserById(payload.id);
    if (!user) {
      return res.status(401).json({
        status: false,
        error: "Please log in",
      });
    }
    req.user = user;
    req.authToken = payload;
  } catch (err) {
    if (err.name === "TokenExpiredError" || err.name === "JsonWebTokenError") {
      const message =
        err.name === "TokenExpiredError"
          ? "Session expired, please log in again"
          : "Invalid token";
      return res.status(401).json({ status: false, error: message });
    }
    console.error(err);
    return res.status(500).json({ status: false, error: "Server error" });
  }

  next();
}

export const allowRoles =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ status: false, error: "Access Denied" });
    }
    next();
  };
