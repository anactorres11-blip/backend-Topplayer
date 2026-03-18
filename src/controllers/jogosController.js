import * as jogoModel from "../models/jogosModel.js";

export async function listar(req, res) {
    const jogos = await jogoModel.listarJogos();
    res.json(jogos);
}

export async function buscarPorId(req, res) {
    const jogo = await jogoModel.buscarJogoPorId(req.params.id);

    if (!jogo) {
        return res.status(404).json({ msg: "Jogo não encontrado" });
    }

    res.json(jogo);
}

export async function criar(req, res) {
    const { nome, genero } = req.body;

    if (!nome || !genero) {
        return res.status(400).json({ msg: "Nome é obrigatório" });
    }

    const id = await jogoModel.criarJogo(nome, genero);

    res.status(201).json({
        msg: "Jogo criado com sucesso",
        id
    });
}

export async function atualizar(req, res) {
    const { nome } = req.body;

    const result = await jogoModel.atualizarJogo(req.params.id, nome);

    if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Jogo não encontrado" });
    }

    res.json({ msg: "Jogo atualizado com sucesso" });
}

export async function deletar(req, res) {
    const result = await jogoModel.deletarJogo(req.params.id);

    if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Jogo não encontrado" });
    }

    res.json({ msg: "Jogo deletado com sucesso" });
}