import express from "express";
import * as userController from "../controllers/user.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();
const adminOnly = [authenticate, authorize(["ADMIN"])];

router.get("/me", authenticate, userController.getUserProfile);
router.put("/me", authenticate, userController.updateUserProfile);

router.get("/", adminOnly, userController.getAllUser);
router.get("/:id", adminOnly, userController.getUserById);
router.put("/:id", adminOnly, userController.updateUserById);

export default router;
