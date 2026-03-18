import { Router } from "express";
import * as jogoController from "../controllers/jogosController.js";

const router = Router();

// 🔹 JOGOS
router.get("/", jogoController.listar);
router.get("/:id", jogoController.buscarPorId);
router.post("/", jogoController.criar);
router.put("/:id", jogoController.atualizar);
router.delete("/:id", jogoController.deletar);

export default router;