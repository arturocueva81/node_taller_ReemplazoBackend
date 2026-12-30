import express from "express";

const app = express();
const PUERTO =3000;

app.use(express.json());
app.get("/",(req, res)=>{
    res.send("Backend Node JS - Taller 03 Funcionando");
});
app.listen(PUERTO,()=>{
    console.log("Server corriendo en el puerto: "+PUERTO);
});