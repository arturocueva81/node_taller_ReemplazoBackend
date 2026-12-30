import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

export function verificarToken(req: Request, res: Response, next: NextFunction) {
    const encabezado = req.headers.authorization;

    if (!encabezado) {
        return res.status(401).json({ mensaje: "Token no enviado" });
    }

    const partes = encabezado.split(" ");

    if (partes.length !== 2 || partes[0] !== "Bearer") {
        return res.status(401).json({ mensaje: "Formato de token invalido" });
    }

    const token = partes[1];

    if (!token) {
        return res.status(401).json({ mensaje: "Token vacio" });
    }

    const secreto = process.env.JWT_SECRET;

    if (!secreto) {
        return res.status(500).json({ mensaje: "Falta JWT_SECRET en el .env" });
    }

    try {
        const datos = jwt.verify(token, secreto);
        (req as any).usuario = datos;
        next();
    } catch (error) {
        return res.status(401).json({ mensaje: "Token invalido o expirado" });
    }
}