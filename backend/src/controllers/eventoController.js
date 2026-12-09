const Evento = require("../models/eventoModel");

// Listar todos los eventos
const listarEventos = async (req, res) => {
  try {
    const eventos = await Evento.obtenerEventos();

    res.status(200).json({
      mensaje: "Eventos obtenidos correctamente",
      datos: eventos,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener los eventos",
      error: error.message,
    });
  }
};

// Registrar un evento
const registrarEvento = async (req, res) => {
  try {
    const { nombre, fecha, lugar, capacidad } = req.body;

    if (
      !nombre?.trim() ||
      !fecha ||
      !lugar?.trim() ||
      !Number.isInteger(Number(capacidad)) ||
      Number(capacidad) < 1
    ) {
      return res.status(400).json({
        mensaje: "Completa correctamente los campos obligatorios",
      });
    }

    const id = await Evento.crearEvento({
      ...req.body,
      capacidad: Number(capacidad),
    });

    res.status(201).json({
      mensaje: "Evento registrado correctamente",
      id,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al registrar el evento",
      error: error.message,
    });
  }
};

// Buscar un evento por ID
const buscarEvento = async (req, res) => {
  try {
    const evento = await Evento.obtenerEventoPorId(req.params.id);

    if (!evento) {
      return res.status(404).json({
        mensaje: "Evento no encontrado",
      });
    }

    res.status(200).json({
      mensaje: "Evento encontrado",
      datos: evento,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al buscar el evento",
      error: error.message,
    });
  }
};

// Actualizar un evento
const editarEvento = async (req, res) => {
  try {
    const { nombre, fecha, lugar, capacidad } = req.body;

    if (
      !nombre?.trim() ||
      !fecha ||
      !lugar?.trim() ||
      !Number.isInteger(Number(capacidad)) ||
      Number(capacidad) < 1
    ) {
      return res.status(400).json({
        mensaje: "Completa correctamente los campos obligatorios",
      });
    }

    const resultado = await Evento.actualizarEvento(req.params.id, {
      ...req.body,
      capacidad: Number(capacidad),
    });

    if (resultado === 0) {
      return res.status(404).json({
        mensaje: "Evento no encontrado o sin cambios",
      });
    }

    res.status(200).json({
      mensaje: "Evento actualizado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al actualizar el evento",
      error: error.message,
    });
  }
};

// Eliminar un evento
const borrarEvento = async (req, res) => {
  try {
    const resultado = await Evento.eliminarEvento(req.params.id);

    if (resultado === 0) {
      return res.status(404).json({
        mensaje: "Evento no encontrado",
      });
    }

    res.status(200).json({
      mensaje: "Evento eliminado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      mensaje:
        "No se pudo eliminar el evento. Verifica si tiene inscripciones.",
      error: error.message,
    });
  }
};

module.exports = {
  listarEventos,
  registrarEvento,
  buscarEvento,
  editarEvento,
  borrarEvento,
};
