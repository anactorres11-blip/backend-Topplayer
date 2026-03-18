import * as partidaModel from "../models/partidasModel.js";

export async function listar(req, res) {
    const partidas = await partidaModel.listarPartidas();
    res.json(partidas);
}

export async function buscarPorId(req, res) {
    const partida = await partidaModel.buscarPartidaPorId(req.params.id);

    if (!partida) {
        return res.status(404).json({ msg: "Partida não encontrada" });
    }

    res.json(partida);
}

export async function criar(req, res) {
    const { player_id, jogo_id, pontos } = req.body;

    if (!player_id || !jogo_id || pontos == null) {
        return res.status(400).json({
            msg: "player_id, jogo_id e pontos são obrigatórios"
        });
    }

    const id = await partidaModel.criarPartida(player_id, jogo_id, pontos);

    res.status(201).json({
        msg: "Partida criada com sucesso",
        id
    });
}

export async function atualizar(req, res) {
    const { pontos } = req.body;

    const result = await partidaModel.atualizarPartida(req.params.id, pontos);

    if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Partida não encontrada" });
    }

    res.json({ msg: "Partida atualizada com sucesso" });
}

export async function deletar(req, res) {
    const result = await partidaModel.deletarPartida(req.params.id);

    if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Partida não encontrada" });
    }

    res.json({ msg: "Partida deletada com sucesso" });
}