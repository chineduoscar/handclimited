import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/user.model.js";

const signToken = (user) =>
  jwt.sign(
    {
      id: user.id,
      fullName: user.full_name,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  
export async function register(req, res) {
  try {
    const { fullName, email, password } = req.body ?? {};
    if (
      ![fullName, email, password].every(
        (v) => typeof v === "string" && v.trim(),
      )
    ) {
      return res.status(400).json({
        status: false,
        error: "Full name, email and password are required",
      });
    }
    if (password.length < 8) {
      return res.status(400).json({
        status: false,
        error: "Password must be at least 8 characters",
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await createUser(
      fullName.trim(),
      email.trim().toLowerCase(),
      hash,
    );

    res.status(201).json({
      status: true,
      message: "Registration successful. Your account is pending approval.",
      user,
      token: signToken(user),
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        status: false,
        error: "Email already registered",
      });
    }
    console.error(error);
    res.status(500).json({ status: false, error: "Server error" });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body ?? {};
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        status: false,
        error: "Email and password are required",
      });
    }

    const user = await findUserByEmail(email.trim().toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        status: false,
        error: "Invalid email or password",
      });
    }

    res.status(200).json({
      status: true,
      message: "Login successful",
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
      },
      token: signToken(user),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, error: "Server error" });
  }
}

export async function getCurrentUser(req, res) {
  res.status(200).json({
    status: true,
    message: "User fetched",
    user: req.user,
    ...(req.authToken.role !== req.user.role
      ? { token: signToken(req.user) }
      : {}),
  });
}
