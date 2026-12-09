const Participante = require("../models/participanteModel");

// Listar participantes
const listarParticipantes = async (req, res) => {
  try {
    const participantes = await Participante.obtenerParticipantes();

    res.status(200).json({
      mensaje: "Participantes obtenidos correctamente",
      datos: participantes,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener participantes",
      error: error.message,
    });
  }
};

// Registrar participante
const registrarParticipante = async (req, res) => {
  try {
    const { nombres, apellidos, correo } = req.body;

    if (!nombres?.trim() || !apellidos?.trim() || !correo?.trim()) {
      return res.status(400).json({
        mensaje: "Completa los campos obligatorios",
      });
    }

    const id = await Participante.crearParticipante(req.body);

    res.status(201).json({
      mensaje: "Participante registrado correctamente",
      id,
    });
  } catch (error) {
    const duplicado = error.code === "ER_DUP_ENTRY";

    res.status(duplicado ? 409 : 500).json({
      mensaje: duplicado
        ? "Ya existe un participante con ese correo"
        : "Error al registrar participante",
    });
  }
};

// Buscar participante por ID
const buscarParticipante = async (req, res) => {
  try {
    const participante = await Participante.obtenerParticipantePorId(
      req.params.id,
    );

    if (!participante) {
      return res.status(404).json({
        mensaje: "Participante no encontrado",
      });
    }

    res.status(200).json({
      mensaje: "Participante encontrado",
      datos: participante,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al buscar participante",
      error: error.message,
    });
  }
};

// Actualizar participante
const editarParticipante = async (req, res) => {
  try {
    const { nombres, apellidos, correo } = req.body;

    if (!nombres?.trim() || !apellidos?.trim() || !correo?.trim()) {
      return res.status(400).json({
        mensaje: "Completa los campos obligatorios",
      });
    }

    const resultado = await Participante.actualizarParticipante(
      req.params.id,
      req.body,
    );

    if (resultado === 0) {
      return res.status(404).json({
        mensaje: "Participante no encontrado o sin cambios",
      });
    }

    res.status(200).json({
      mensaje: "Participante actualizado correctamente",
    });
  } catch (error) {
    const duplicado = error.code === "ER_DUP_ENTRY";

    res.status(duplicado ? 409 : 500).json({
      mensaje: duplicado
        ? "Ese correo ya pertenece a otro participante"
        : "Error al actualizar participante",
    });
  }
};

// Eliminar participante
const borrarParticipante = async (req, res) => {
  try {
    const resultado = await Participante.eliminarParticipante(req.params.id);

    if (resultado === 0) {
      return res.status(404).json({
        mensaje: "Participante no encontrado",
      });
    }

    res.status(200).json({
      mensaje: "Participante eliminado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      mensaje:
        "No se pudo eliminar el participante. Verifica si tiene inscripciones.",
      error: error.message,
    });
  }
};

module.exports = {
  listarParticipantes,
  registrarParticipante,
  buscarParticipante,
  editarParticipante,
  borrarParticipante,
};
