import express from "express";
import {

  getAllById,
 

  } from "../controllers/userControllers.js";

const router = express.Router();

router.get("/users/:id", getAllById);

export default router;