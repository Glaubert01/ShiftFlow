import { Router } from "express";
import { MeController } from "../controllers/me.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, MeController.get);

export default router;
