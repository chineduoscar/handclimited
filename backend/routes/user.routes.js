import { Router } from "express";
import {
  getAllUsers,
  getSingleUser,
  updateUser,
  updateUserRole,
  deleteUser,
} from "../controllers/user.controller.js";
import { protect, allowRoles } from "../middlewares/auth.middleware.js";

const router = Router();
const admins = allowRoles("admin", "superadmin");
const superadmin = allowRoles("superadmin");

router.use(protect);
router.get("/", admins, getAllUsers);
router.get("/:id", admins, getSingleUser);
router.patch("/:id", superadmin, updateUser);
router.patch("/:id/role", superadmin, updateUserRole);
router.delete("/:id", superadmin, deleteUser);

export default router;
