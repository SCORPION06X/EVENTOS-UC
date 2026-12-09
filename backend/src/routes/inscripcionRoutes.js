const express = require("express");
const router = express.Router();

const {
  listarInscripciones,
  registrarInscripcion,
  borrarInscripcion,
} = require("../controllers/inscripcionController");

router.get("/", listarInscripciones);
router.post("/", registrarInscripcion);
router.delete("/:id", borrarInscripcion);

module.exports = router;
