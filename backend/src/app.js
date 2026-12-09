const express = require("express");
const cors = require("cors");

const app = express();

const eventoRoutes = require("./routes/eventoRoutes");
const participanteRoutes = require("./routes/participanteRoutes");
const inscripcionRoutes = require("./routes/inscripcionRoutes");

// Configuración
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "Bienvenido a la API REST de EVENTOS UC",
    estado: "Servidor funcionando correctamente",
  });
});

// Ruta de estado
app.get("/api/estado", (req, res) => {
  res.json({
    mensaje: "API de EVENTOS UC activa",
  });
});

// Rutas de eventos
app.use("/api/eventos", eventoRoutes);
app.use("/api/participantes", participanteRoutes);
app.use("/api/inscripciones", inscripcionRoutes);
module.exports = app;
