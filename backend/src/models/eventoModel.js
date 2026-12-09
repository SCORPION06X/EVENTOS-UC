const { db } = require("../config/db");

// Obtener todos los eventos
const obtenerEventos = async () => {
  const [resultado] = await db.query("SELECT * FROM eventos ORDER BY id DESC");

  return resultado;
};

// Registrar un evento
const crearEvento = async (evento) => {
  const { nombre, descripcion, fecha, lugar, capacidad } = evento;

  const [resultado] = await db.query(
    `INSERT INTO eventos
    (nombre, descripcion, fecha, lugar, capacidad)
    VALUES (?, ?, ?, ?, ?)`,
    [nombre, descripcion, fecha, lugar, capacidad],
  );

  return resultado.insertId;
};

// Buscar un evento por ID
const obtenerEventoPorId = async (id) => {
  const [resultado] = await db.query("SELECT * FROM eventos WHERE id = ?", [
    id,
  ]);

  return resultado[0];
};

// Actualizar un evento
const actualizarEvento = async (id, evento) => {
  const { nombre, descripcion, fecha, lugar, capacidad } = evento;

  const [resultado] = await db.query(
    `UPDATE eventos
    SET nombre = ?, descripcion = ?, fecha = ?, lugar = ?, capacidad = ?
    WHERE id = ?`,
    [nombre, descripcion, fecha, lugar, capacidad, id],
  );

  return resultado.affectedRows;
};

// Eliminar un evento
const eliminarEvento = async (id) => {
  const [resultado] = await db.query("DELETE FROM eventos WHERE id = ?", [id]);

  return resultado.affectedRows;
};

module.exports = {
  obtenerEventos,
  crearEvento,
  obtenerEventoPorId,
  actualizarEvento,
  eliminarEvento,
};
