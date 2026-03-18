import { Router } from "express";
import * as playerController from "../controllers/playersController.js";

const router = Router();

// 🔹 PARTIDAS
router.get("/", playerController.listar);
router.get("/:id", playerController.buscarPorId);
router.post("/", playerController.criar);
router.put("/:id", playerController.atualizar);
router.delete("/:id", playerController.deletar);

export default router;