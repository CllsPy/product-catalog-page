import express from "express";
import { getHealth } from "../controllers/controllerHealth.js"

const router = express.Router();

router.get("/", getHealth)

export default router