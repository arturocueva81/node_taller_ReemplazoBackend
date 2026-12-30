import "dotenv/config";
import express from "express";
import itemsRouter from "./routes/items.js";

const app = express();
const PUERTO = 3000;

app.use(express.json());
app.get("/", (req, res) => {
    res.send("Backend Node.js del Taller 3 funcionando");
});
app.use("/auth/items", itemsRouter);

app.listen(PUERTO, () => {
    console.log("Servidor corriendo en el puerto: " + PUERTO);
});