import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { expressInterest, getInterestedProducts, getInteressados, updateStatus } from "../controllers/interesse.controller.js";

const router = express.Router();

router.route("/aplicar/:id").get(isAuthenticated, expressInterest);
router.route("/get").get(isAuthenticated, getInterestedProducts);
router.route("/:id/aplicar").get(isAuthenticated, getInteressados);   
router.route("/status/:id/update").post(isAuthenticated, updateStatus) 
 
export default router;  