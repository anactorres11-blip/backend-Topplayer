import dontenv from "dotenv"
dontenv.config();
import app from "./src/app.js";

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`Servidor rodando http://localhost:${PORT}`)
})
