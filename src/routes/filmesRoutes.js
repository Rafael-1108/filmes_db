import { Router } from "express";
import * as FilmeController from "../controllers/filmesControllers.js"

const router = Router();

// Rotas Get e GetById 
router.get("/", FilmeController.listarTodos);

router.get("/:id", FilmeController.listarUm);

// Rota Create
router.post("/", FilmeController.criar);

// Rota Delete 
router.delete("/:id", FilmeController.apagar); 

// Rota Update 
router.put("/:id", FilmeController.atualizar); 

export default router;