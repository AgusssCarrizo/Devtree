// Importar express y el router para usar las rutas definidas en router.ts

import express from "express";
import router from "./router";
import { connectDB } from "./config/db";

const app = express();
connectDB();

//Leer datos de formularios
app.use(express.json());

//app use sirve para rotuear las rutas que estan en router, indicando la ruta base
app.use("/", router);

export default app;
