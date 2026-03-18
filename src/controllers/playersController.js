import * as playersModel from "../models/playersModel.js";

export async function listar(req, res) {
    const partidas = await playersModel.listarPlayers();
    res.json(partidas);
}

export async function buscarPorId(req, res) {
    const partida = await playersModel.buscarPartidaPorId(req.params.id);

    if (!partida) {
        return res.status(404).json({ msg: "Partida não encontrada" });
    }

    res.json(partida);
}

export async function criar(req, res) {
    const { nickname, plataforma } = req.body;

    if (!nickname || !plataforma == null) {
        return res.status(400).json({
            msg: "nickname, plataformas são obrigatórios"
        });
    }

    const id = await playersModel.criarPlayer({nickname, plataforma});

    res.status(201).json({
        msg: "Partida criada com sucesso",
        id
    });
}

export async function atualizar(req, res) {
    const { pontos } = req.body;

    const result = await playersModel.atualizarPartida(req.params.id, pontos);

    if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Partida não encontrada" });
    }

    res.json({ msg: "Partida atualizada com sucesso" });
}

export async function deletar(req, res) {
    const result = await playersModel.deletarPlayers(req.params.id);

    if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Partida não encontrada" });
    }

    res.json({ msg: "Partida deletada com sucesso" });
}