import jwt from "jsonwebtoken";

export function protect(req, res, next) {
  const [type, token] = (req.headers.authorization || "").split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      status: false,
      error: "Please log in",
    });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    const message =
      err.name === "TokenExpiredError"
        ? "Session expired, please log in again"
        : "Invalid token";
    return res.status(401).json({ status: false, error: message });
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
