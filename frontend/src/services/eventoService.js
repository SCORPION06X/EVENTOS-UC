import axios from "axios";

const API_URL = "http://localhost:3000/api/eventos";

// Obtener todos los eventos
export const obtenerEventos = async () => {
  const respuesta = await axios.get(API_URL);
  return respuesta.data.datos;
};

// Registrar un evento
export const registrarEvento = async (evento) => {
  const respuesta = await axios.post(API_URL, evento);
  return respuesta.data;
};

// Actualizar un evento
export const actualizarEvento = async (id, evento) => {
  const respuesta = await axios.put(`${API_URL}/${id}`, evento);
  return respuesta.data;
};

// Eliminar un evento
export const eliminarEvento = async (id) => {
  const respuesta = await axios.delete(`${API_URL}/${id}`);
  return respuesta.data;
};

export default {
  obtenerEventos,
  registrarEvento,
  actualizarEvento,
  eliminarEvento,
};
