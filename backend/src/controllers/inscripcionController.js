const Inscripcion = require("../models/inscripcionModel");

// Listar todas las inscripciones
const listarInscripciones = async (req, res) => {
  try {
    const inscripciones = await Inscripcion.obtenerInscripciones();

    res.status(200).json({
      mensaje: "Inscripciones obtenidas correctamente",
      datos: inscripciones,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener las inscripciones",
      error: error.message,
    });
  }
};

// Registrar una inscripción

const registrarInscripcion = async (req, res) => {
  try {
    const { participanteId, eventoId } = req.body;

    if (
      !Number.isInteger(Number(participanteId)) ||
      Number(participanteId) < 1 ||
      !Number.isInteger(Number(eventoId)) ||
      Number(eventoId) < 1
    ) {
      return res.status(400).json({
        mensaje: "Selecciona un participante y un evento válidos",
      });
    }

    const id = await Inscripcion.crearInscripcion({
      participanteId: Number(participanteId),
      eventoId: Number(eventoId),
    });

    return res.status(201).json({
      mensaje: "Inscripción registrada correctamente",
      id,
    });
  } catch (error) {
    if (error.message === "EVENTO_SIN_CUPOS") {
      return res.status(409).json({
        mensaje: "Este evento ya no tiene cupos disponibles.",
      });
    }

    if (error.message === "EVENTO_NO_EXISTE") {
      return res.status(404).json({
        mensaje: "El evento seleccionado no existe.",
      });
    }

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        mensaje: "Este participante ya está inscrito en ese evento.",
      });
    }

    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({
        mensaje: "El participante o el evento seleccionado no existe.",
      });
    }

    return res.status(500).json({
      mensaje: "Error al registrar la inscripción.",
      error: error.message,
    });
  }
};

// Eliminar una inscripción
const borrarInscripcion = async (req, res) => {
  try {
    const resultado = await Inscripcion.eliminarInscripcion(req.params.id);

    if (resultado === 0) {
      return res.status(404).json({
        mensaje: "Inscripción no encontrada",
      });
    }

    res.status(200).json({
      mensaje: "Inscripción eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al eliminar la inscripción",
      error: error.message,
    });
  }
};

module.exports = {
  listarInscripciones,
  registrarInscripcion,
  borrarInscripcion,
};
