import {Router} from "express";
import { login, register, verifyToken, logout, updateCondition } from "../controllers/user.controller.js";


const router = Router();

router.route("/login").post(login)
router.route("/register").post(register)
router.route("/verify").get(verifyToken)
router.route("/logout").post(logout)
router.route("/update-condition").post(updateCondition)
router.route("/add_to_activity")
router.route("/get_all_activity")

export default router;
