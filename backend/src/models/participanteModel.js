const { db } = require("../config/db");

// Obtener todos los participantes
const obtenerParticipantes = async () => {
  const [resultado] = await db.query(
    "SELECT * FROM participantes ORDER BY id DESC",
  );

  return resultado;
};

// Registrar participante
const crearParticipante = async (participante) => {
  const { nombres, apellidos, correo, telefono } = participante;

  const [resultado] = await db.query(
    `INSERT INTO participantes
    (nombres, apellidos, correo, telefono)
    VALUES (?, ?, ?, ?)`,
    [nombres, apellidos, correo, telefono || null],
  );

  return resultado.insertId;
};

// Buscar participante por ID
const obtenerParticipantePorId = async (id) => {
  const [resultado] = await db.query(
    "SELECT * FROM participantes WHERE id = ?",
    [id],
  );

  return resultado[0];
};

// Actualizar participante
const actualizarParticipante = async (id, participante) => {
  const { nombres, apellidos, correo, telefono } = participante;

  const [resultado] = await db.query(
    `UPDATE participantes
    SET nombres = ?, apellidos = ?, correo = ?, telefono = ?
    WHERE id = ?`,
    [nombres, apellidos, correo, telefono || null, id],
  );

  return resultado.affectedRows;
};

// Eliminar participante
const eliminarParticipante = async (id) => {
  const [resultado] = await db.query("DELETE FROM participantes WHERE id = ?", [
    id,
  ]);

  return resultado.affectedRows;
};

module.exports = {
  obtenerParticipantes,
  crearParticipante,
  obtenerParticipantePorId,
  actualizarParticipante,
  eliminarParticipante,
};
