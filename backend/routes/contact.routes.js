import { Router } from "express";
import {
  sendMessage,
  getAllMessages,
  getSingleMessage,
  deleteMessage,
} from "../controllers/contact.controller.js";
import { protect, allowRoles } from "../middlewares/auth.middleware.js";

const router = Router();
const adminOnly = [protect, allowRoles("admin", "superadmin")];

router.post("/", sendMessage);
router.get("/", adminOnly, getAllMessages);
router.get("/:id", adminOnly, getSingleMessage);
router.delete("/:id", adminOnly, deleteMessage);

export default router;
