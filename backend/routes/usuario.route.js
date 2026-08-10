import express from "express";
import { adicionarFavorito, listarFavoritos, login, logout, register, removerFavorito, resetarSenha, solicitarResetSenha, updateProfile } from "../controllers/usuario.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { uploadUnico } from "../middlewares/multer.js";

const router = express.Router();

router.route("/register").post(uploadUnico, register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/perfil/update").post(isAuthenticated, uploadUnico, updateProfile );

router.route("/esqueci-minha-senha").post(solicitarResetSenha); 
router.route("/reset-senha").post(resetarSenha); 

router.route("/favoritos/adicionar").post(isAuthenticated, adicionarFavorito);
router.route("/favoritos/remover").post(isAuthenticated, removerFavorito);
router.route("/favoritos/:userId").get(isAuthenticated, listarFavoritos);


export default router;  