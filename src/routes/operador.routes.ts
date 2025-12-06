import { Router } from "express";
import { OperadorController } from "../controllers/operador.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/role.middleware";

const router = Router();

router.get(
  "/operadores",
  authMiddleware,
  requireRole(["LIDER_TURNO"]),
  OperadorController.listar
);

export default router;
