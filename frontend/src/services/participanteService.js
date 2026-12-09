import axios from "axios";

const API_URL = "http://localhost:3000/api/participantes";

// Obtener participantes
export const obtenerParticipantes = async () => {
  const respuesta = await axios.get(API_URL);
  return respuesta.data.datos;
};

// Registrar participante
export const registrarParticipante = async (participante) => {
  const respuesta = await axios.post(API_URL, participante);
  return respuesta.data;
};

// Actualizar participante
export const actualizarParticipante = async (id, participante) => {
  const respuesta = await axios.put(`${API_URL}/${id}`, participante);
  return respuesta.data;
};

// Eliminar participante
export const eliminarParticipante = async (id) => {
  const respuesta = await axios.delete(`${API_URL}/${id}`);
  return respuesta.data;
};

export default {
  obtenerParticipantes,
  registrarParticipante,
  actualizarParticipante,
  eliminarParticipante,
};
