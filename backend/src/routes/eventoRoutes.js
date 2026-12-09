const express = require("express");

const router = express.Router();

const {
  listarEventos,
  registrarEvento,
  buscarEvento,
  editarEvento,
  borrarEvento,
} = require("../controllers/eventoController");

// GET: Obtener todos los eventos
router.get("/", listarEventos);

// POST: Registrar un evento
router.post("/", registrarEvento);

// GET: Obtener un evento por ID
router.get("/:id", buscarEvento);

// PUT: Actualizar un evento
router.put("/:id", editarEvento);

// DELETE: Eliminar un evento
router.delete("/:id", borrarEvento);

module.exports = router;
