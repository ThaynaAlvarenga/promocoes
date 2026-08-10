import express, { urlencoded } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv"; 
import connectDB from "./bd/connect.js"; 
import usuarioRoute from "./routes/usuario.route.js"
import empresaRoute from "./routes/empresa.route.js"
import produtoRoute from "./routes/produto.route.js"
import interesseRoute from "./routes/interesse.route.js"

dotenv.config({});

const app = express(); 

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(urlencoded({extended:true}));
app.use(cookieParser());

const corsOptions = {
    origin:"http://localhost:5173",
    credentials:true 
}
 
app.use(cors(corsOptions));

app.use("/api/v1/usuario", usuarioRoute);
app.use("/api/v1/empresa", empresaRoute);
app.use("/api/v1/produto", produtoRoute);
app.use("/api/v1/interesse", interesseRoute); 

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    connectDB();
    console.log(`Servidor rodando na porta ${PORT}`);
})