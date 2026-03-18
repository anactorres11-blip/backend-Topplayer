import { conexao } from "../config/db.js";

// Listar todos os jogos
export async function listarJogos() {
    const [rows] = await conexao.query("SELECT * FROM jogos");
    return rows;
}

// Buscar jogo por ID
export async function buscarJogoPorId(id) {
    const [rows] = await conexao.query(
        "SELECT * FROM jogos WHERE id = ?",
        [id]
    );
    return rows[0];
}

// Criar jogo
export async function criarJogo(nome, genero) {
    const [result] = await conexao.query(
        "INSERT INTO jogos (nome, genero) VALUES (?, ?)",
        [nome, genero]
    );
    return result.insertId;
}

// Atualizar jogo
export async function atualizarJogo(id, nome) {
    const [result] = await conexao.query(
        "UPDATE jogos SET nome = ? WHERE id = ?",
        [nome, id]
    );
    return result;
}

// Deletar jogo
export async function deletarJogo(id) {
    const [result] = await conexao.query(
        "DELETE FROM jogos WHERE id = ?",
        [id]
    );
    return result;
}