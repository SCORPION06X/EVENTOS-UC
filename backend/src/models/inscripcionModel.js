const { db } = require("../config/db");

// Obtener todas las inscripciones
const obtenerInscripciones = async () => {
  const [resultado] = await db.query(`
    SELECT
      i.id,
      i.participante_id AS participanteId,
      i.evento_id AS eventoId,
      DATE_FORMAT(i.fecha_inscripcion, '%d/%m/%Y') AS fechaInscripcion,
      p.nombres,
      p.apellidos,
      e.nombre AS nombreEvento
    FROM inscripciones i
    INNER JOIN participantes p ON i.participante_id = p.id
    INNER JOIN eventos e ON i.evento_id = e.id
    ORDER BY i.id DESC
  `);

  return resultado;
};

// Registrar una inscripción

const crearInscripcion = async (inscripcion) => {
  const { participanteId, eventoId } = inscripcion;

  // Consultar la capacidad del evento y sus inscritos actuales
  const [eventos] = await db.query(
    `SELECT
      e.capacidad,
      COUNT(i.id) AS inscritos
     FROM eventos e
     LEFT JOIN inscripciones i ON e.id = i.evento_id
     WHERE e.id = ?
     GROUP BY e.id`,
    [eventoId],
  );

  if (eventos.length === 0) {
    throw new Error("EVENTO_NO_EXISTE");
  }

  const { capacidad, inscritos } = eventos[0];

  if (Number(inscritos) >= Number(capacidad)) {
    throw new Error("EVENTO_SIN_CUPOS");
  }

  // Registrar la inscripción
  const [resultado] = await db.query(
    `INSERT INTO inscripciones
    (participante_id, evento_id)
    VALUES (?, ?)`,
    [participanteId, eventoId],
  );

  return resultado.insertId;
};

// Eliminar una inscripción
const eliminarInscripcion = async (id) => {
  const [resultado] = await db.query("DELETE FROM inscripciones WHERE id = ?", [
    id,
  ]);

  return resultado.affectedRows;
};

module.exports = {
  obtenerInscripciones,
  crearInscripcion,
  eliminarInscripcion,
};
