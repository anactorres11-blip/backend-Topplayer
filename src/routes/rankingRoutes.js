import { Router } from "express";
import * as rankingController from "../controllers/rankingController.js";

const router = Router();

// 🔹 RANKING GERAL
router.get("/ranking", rankingController.rankingGeral);

// 🔹 RANKING POR JOGO
router.get("/ranking/:jogo_id", rankingController.rankingPorJogo);

export default router;