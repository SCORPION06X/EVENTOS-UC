const express = require("express");

const router = express.Router();

const {
  listarParticipantes,
  registrarParticipante,
  buscarParticipante,
  editarParticipante,
  borrarParticipante,
} = require("../controllers/participanteController");

// GET: Listar participantes
router.get("/", listarParticipantes);

// POST: Registrar participante
router.post("/", registrarParticipante);

// GET: Buscar participante por ID
router.get("/:id", buscarParticipante);

// PUT: Actualizar participante
router.put("/:id", editarParticipante);

// DELETE: Eliminar participante
router.delete("/:id", borrarParticipante);

module.exports = router;
