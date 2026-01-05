import express from "express";
import { Home, register } from "../controller/auth-controller.js";

const router = express.Router();

router.get("/", Home);
router.post("/register", register);

export default router;
