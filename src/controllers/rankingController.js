import * as rankingModel from "../models/rankingModel.js";

export async function rankingGeral(req, res) {
    const limite = req.query.limite || 10;

    const ranking = await rankingModel.rankingGeral(limite);

    res.json(ranking);
}

export async function rankingPorJogo(req, res) {
    const { jogo_id } = req.params;
    const limite = req.query.limite || 10;

    if (!jogo_id) {
        return res.status(400).json({ msg: "jogo_id é obrigatório" });
    }

    const ranking = await rankingModel.rankingPorJogo(jogo_id, limite);

    res.json(ranking);
}