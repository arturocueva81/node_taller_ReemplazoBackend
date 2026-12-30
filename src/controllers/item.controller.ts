import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";

export async function eliminarItem(req: Request, res: Response) {
    const { id } = req.params;

    try {
        const mascota = await prisma.mascotas.findUnique({
            where: { id: Number(id) },
        });

        if (!mascota) {
            return res.status(404).json({ mensaje: "No existe la mascota con el id: " + id });
        }

        await prisma.mascotas.delete({
            where: { id: Number(id) },
        });

        return res.status(200).json({ mensaje: "Mascota eliminada correctamente" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ mensaje: "Error al eliminar la mascota" });
    }
}

export async function actualizarItem(req: Request, res: Response) {
    const { id } = req.params;
    const { nombre, raza } = req.body ?? {};

    try {
        const existente = await prisma.mascotas.findUnique({
            where: { id: Number(id) },
        });

        if (!existente) {
            return res.status(404).json({ mensaje: "No existe la mascota con el id: " + id });
        }

        const datos = {
            nombre: nombre ?? existente.nombre,
            raza: raza ?? existente.raza,
            foto: req.file ? Buffer.from(req.file.buffer) : existente.foto,
            mime_type: req.file ? req.file.mimetype : existente.mime_type,
        };

        const actualizada = await prisma.mascotas.update({
            where: { id: Number(id) },
            data: datos,
        });

        return res.status(200).json(actualizada);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ mensaje: "Error al actualizar la mascota" });
    }
}