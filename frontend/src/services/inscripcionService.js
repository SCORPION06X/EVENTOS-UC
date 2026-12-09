import axios from "axios";

const API_URL = "http://localhost:3000/api/inscripciones";

// Obtener todas las inscripciones
export const obtenerInscripciones = async () => {
  const respuesta = await axios.get(API_URL);
  return respuesta.data.datos;
};

// Registrar una inscripción
export const registrarInscripcion = async (inscripcion) => {
  const respuesta = await axios.post(API_URL, inscripcion);
  return respuesta.data;
};

// Eliminar una inscripción
export const eliminarInscripcion = async (id) => {
  const respuesta = await axios.delete(`${API_URL}/${id}`);
  return respuesta.data;
};
