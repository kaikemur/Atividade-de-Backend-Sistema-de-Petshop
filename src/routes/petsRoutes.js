import { Router } from "express";
import * as petsControllers from './../controllers/petsControllers.js'

const router = Router();


router.get("/", petsControllers.listarTodos);

router.get("/:id", petsControllers.listarUm);

export default router