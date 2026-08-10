import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { deleteProduto, getAdminProduto, getAllProdutos, getProdutoById, postProduto, updateProduto } from "../controllers/produto.controller.js";
import { uploadMiddleware } from "../middlewares/multer.js";

const router = express.Router();
 
router.route("/post").post(isAuthenticated, uploadMiddleware, postProduto);
router.route("/get").get(getAllProdutos); 
router.route("/getadminprodutos").get(isAuthenticated, getAdminProduto);    
router.route("/get/:id").get(getProdutoById);
router.route('/delete/:id').delete(isAuthenticated, deleteProduto);
router.route('/update/:id').put(isAuthenticated,uploadMiddleware, updateProduto);

export default router; 