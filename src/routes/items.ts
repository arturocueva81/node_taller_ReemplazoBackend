import { Router } from "express";
import multer from "multer";
import { verificarToken } from "../middlewares/auth.middleware.js";
import { actualizarItem, eliminarItem } from "../controllers/item.controller.js";

const router = Router();

// guardamos el archivo en memoria para pasarlo a Prisma como Buffer
const subir = multer({ storage: multer.memoryStorage() });

router.delete("/:id", verificarToken, eliminarItem);
router.put("/:id", verificarToken, subir.single("foto"), actualizarItem);

export default router;