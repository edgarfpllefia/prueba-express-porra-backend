import express from "express";
import { getAllPorras } from "../controller/PorrasController.js";

const router = express.Router();

router.get("/", getAllPorras);

export default router;
