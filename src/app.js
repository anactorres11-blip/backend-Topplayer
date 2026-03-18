//const express= require("express");
import express from "express";
import cors from "cors";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import jogoRoutes from "./routes/jogosRoutes.js";
import partidaRoutes from "./routes/partidasRoutes.js";
import playerRoutes from "./routes/playersRoutes.js";

const app = express();
app.use(express.json())// formato JSON 
app.use(cors())// deixa o backend conectar com o frontend 

app.get("/", (req, res)=>{
    res.json({msg:"Hello World"})
})

app.use("/usuarios", usuarioRoutes)
app.use("/jogos", jogoRoutes);
app.use("/partidas", partidaRoutes)
app.use("/players", playerRoutes)

export default app