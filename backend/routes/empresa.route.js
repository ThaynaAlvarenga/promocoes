import express from "express";
import { deleteEmpresa, getEmpresa, getEmpresaById, registerEmpresa, updateEmpresa } from "../controllers/empresa.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { uploadUnico } from "../middlewares/multer.js";

const router = express.Router(); 

router.route("/register").post(isAuthenticated,registerEmpresa);
router.route("/get").get(isAuthenticated, getEmpresa);
router.route("/get/:id").get(isAuthenticated, getEmpresaById);
router.route("/update/:id").put(isAuthenticated, uploadUnico, updateEmpresa);
router.route("/delete/:id").delete(isAuthenticated, deleteEmpresa); 

export default router;