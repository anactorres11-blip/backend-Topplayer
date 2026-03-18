import { conexao } from "../config/db.js";

export async function listarUsuarios() {
    console.log("Chegou no listar model")
    const [resultado] = await conexao.query(
        "SELECT id, nome, email, criado_em FROM usuarios ORDER BY id DESC "
    );

    console.log("Rodou no listar model")
    return resultado
}

export async function buscarUsuarios(id) {
    const [resultado] = await conexao.query(
        "SELECT id, nome, email, criado_em FROM usuarios WHERE id = ? ",
        [id]
    );
    return resultado[0]

}

export async function criarUsuario({ nome, email, senha_hash }) {
    console.log({ nome, email, senha_hash })
    const [resultado] = await conexao.query(
        "INSERT INTO usuarios (nome, email, senha_hash) VALUES (?,?,?)",
        [nome, email, senha_hash]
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