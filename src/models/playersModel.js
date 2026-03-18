import { conexao } from "../config/db.js";

export async function listarPlayers() {
    console.log("Chegou no listar model")
    const [resultado] = await conexao.query(
        "SELECT * FROM players ORDER BY id DESC "
    );

    
    return resultado
}

export async function buscarPorID(id) {
    const [resultado] = await conexao.query(
        "SELECT * FROM players WHERE id = ? ",
        [id]
    );
    return resultado[0]

}

export async function criarPlayer({ nickname, plataforma }) {
    console.log({ nickname, plataforma })
    const [resultado] = await conexao.query(
        "INSERT INTO players (nickname, plataforma) VALUES (?,?)",
        [nickname, plataforma]
    )
    return resultado.insertId;
}

export async function buscarUsuarioPorEmail(email) {
    const [resultado] = await conexao.query(
        "SELECT id, nome, email, senha_hash, criado_em FROM usuarios WHERE email = ?",
        [email]
    );

    return resultado[0];



}

export async function deletarPlayers(id) {

}