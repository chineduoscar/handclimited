import {
  findAllUsers,
  findUserById,
  updateUserById,
  updateRoleById,
  deleteUserById,
} from "../models/user.model.js";

const fail = [
  500,
  { status: false, message: "Server error", error: "Server error" },
];
const clean = (v) => (typeof v === "string" ? v.trim() : "");
const validId = (id) => /^[1-9]\d{0,8}$/.test(id);
const ROLES = ["user", "admin", "superadmin"];

export async function getAllUsers(req, res) {
  try {
    const data = await findAllUsers();
    res.status(200).json({ status: true, message: "Users fetched", data });
  } catch (err) {
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}

export async function getSingleUser(req, res) {
  try {
    const { id } = req.params;
    const data = validId(id) ? await findUserById(id) : null;
    if (!data)
      return res.status(404).json({ status: false, error: "User not found" });
    res.status(200).json({ status: true, message: "User fetched", data });
  } catch (err) {
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}

export async function updateUser(req, res) {
  try {
    const { id } = req.params;
    const fullName = clean(req.body?.fullName) || null;
    const email = clean(req.body?.email).toLowerCase() || null;

    let error;
    if (!fullName && !email) error = "Provide a full name or email to update";
    else if (email && !/^\S+@\S+\.\S+$/.test(email))
      error = "Enter a valid email address";
    else if (fullName?.length > 100 || email?.length > 255)
      error = "One or more fields are too long";
    if (error) return res.status(400).json({ status: false, error });

    const data = validId(id)
      ? await updateUserById(id, { fullName, email })
      : null;
    if (!data)
      return res.status(404).json({ status: false, error: "User not found" });
    res.status(200).json({ status: true, message: "User updated", data });
  } catch (err) {
    if (err.code === "23505") {
      return res
        .status(409)
        .json({ status: false, error: "Email already in use" });
    }
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}

export async function updateUserRole(req, res) {
  try {
    const { id } = req.params;
    const role = req.body?.role;
    if (!ROLES.includes(role)) {
      return res
        .status(400)
        .json({
          status: false,
          error: "Role must be user, admin or superadmin",
        });
    }
    if (Number(id) === req.user.id) {
      return res
        .status(400)
        .json({ status: false, error: "You cannot change your own role" });
    }

    const data = validId(id) ? await updateRoleById(id, role) : null;
    if (!data)
      return res.status(404).json({ status: false, error: "User not found" });
    res.status(200).json({ status: true, message: "Role updated", data });
  } catch (err) {
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}

export async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    if (Number(id) === req.user.id) {
      return res
        .status(400)
        .json({ status: false, error: "You cannot delete your own account" });
    }

    const deleted = validId(id) ? await deleteUserById(id) : null;
    if (!deleted)
      return res.status(404).json({ status: false, error: "User not found" });
    res.status(200).json({ status: true, message: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(fail[0]).json(fail[1]);
  }
}
