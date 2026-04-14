import express from "express";
import "dotenv/config";
import routerPorras from "./routes/routerPorras.js";
import cors from "cors";

const app = express();
app.use(cors());

app.use("/api/porras", routerPorras);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Servidor corriendo en el puerto 3001");
});
