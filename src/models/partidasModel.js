import { conexao } from "../config/db.js";

// Listar todas as partidas
export async function listarPartidas() {
    const [rows] = await conexao.query(`
        SELECT 
            p.id,
            pl.nickname,
            j.nome AS jogo,
            p.pontos,
            p.data_partida
        FROM partidas p
        JOIN players pl ON pl.id = p.player_id
        JOIN jogos j ON j.id = p.jogo_id
        ORDER BY p.data_partida DESC
    `);

    return rows;
}

// Buscar partida por ID
export async function buscarPartidaPorId(id) {
    const [rows] = await conexao.query(
        "SELECT * FROM partidas WHERE id = ?",
        [id]
    );
    return rows[0];
}

// Criar partida
export async function criarPartida(player_id, jogo_id, pontos) {
    const [result] = await conexao.query(
        `INSERT INTO partidas (player_id, jogo_id, pontos, data_partida)
         VALUES (?, ?, ?, NOW())`,
        [player_id, jogo_id, pontos]
    );

    return result.insertId;
}

// Atualizar partida
export async function atualizarPartida(id, pontos) {
    const [result] = await conexao.query(
        "UPDATE partidas SET pontos = ? WHERE id = ?",
        [pontos, id]
    );
    return result;
}

// Deletar partida
export async function deletarPartida(id) {
    const [result] = await conexao.query(
        "DELETE FROM partidas WHERE id = ?",
        [id]
    );
    return result;
}