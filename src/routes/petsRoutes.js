import { Router } from "express";
import * as petsControllers from './../controllers/petsControllers.js'

const router = Router();


router.get("/", petsControllers.listarTodos);

router.get("/:id", petsControllers.listarUm);

router.post("/", petsControllers.criarPet);

router.put("/:id", petsControllers.atualizarPet);

router.delete("/:id", petsControllers.apagarPet);

export default router