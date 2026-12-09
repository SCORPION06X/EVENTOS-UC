import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  CircularProgress,
} from "@mui/material";

import {
  obtenerInscripciones,
  registrarInscripcion,
  eliminarInscripcion,
} from "../services/inscripcionService";

import { obtenerEventos } from "../services/eventoService";
import { obtenerParticipantes } from "../services/participanteService";

function Inscripciones() {
  const [inscripciones, setInscripciones] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);

  const [participanteId, setParticipanteId] = useState("");
  const [eventoId, setEventoId] = useState("");

  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError("");

      const [listaInscripciones, listaEventos, listaParticipantes] =
        await Promise.all([
          obtenerInscripciones(),
          obtenerEventos(),
          obtenerParticipantes(),
        ]);

      setInscripciones(listaInscripciones);
      setEventos(listaEventos);
      setParticipantes(listaParticipantes);
    } catch (error) {
      setError(
        error.response?.data?.mensaje || "No se pudieron cargar los datos.",
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleRegistrar = async () => {
    setMensaje("");
    setError("");

    if (!participanteId || !eventoId) {
      setError("Selecciona un participante y un evento.");
      return;
    }

    try {
      const respuesta = await registrarInscripcion({
        participanteId: Number(participanteId),
        eventoId: Number(eventoId),
      });

      setMensaje(respuesta.mensaje);
      setParticipanteId("");
      setEventoId("");

      await cargarDatos();
    } catch (error) {
      setError(
        error.response?.data?.mensaje || "No se pudo registrar la inscripción.",
      );
    }
  };

  const handleEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar esta inscripción?",
    );

    if (!confirmar) return;

    setMensaje("");
    setError("");

    try {
      const respuesta = await eliminarInscripcion(id);
      setMensaje(respuesta.mensaje);
      await cargarDatos();
    } catch (error) {
      setError(
        error.response?.data?.mensaje || "No se pudo eliminar la inscripción.",
      );
    }
  };

  if (cargando) {
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Cargando inscripciones...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Gestión de Inscripciones
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Registra participantes en los eventos de la Universidad Continental.
      </Typography>

      {mensaje && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {mensaje}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Registrar nueva inscripción
        </Typography>

        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 2 }}>
          <TextField
            select
            label="Seleccionar participante"
            value={participanteId}
            onChange={(e) => setParticipanteId(e.target.value)}
            sx={{ minWidth: 250, flex: 1 }}
          >
            {participantes.map((participante) => (
              <MenuItem key={participante.id} value={participante.id}>
                {participante.nombres} {participante.apellidos}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Seleccionar evento"
            value={eventoId}
            onChange={(e) => setEventoId(e.target.value)}
            sx={{ minWidth: 250, flex: 1 }}
          >
            {eventos.map((evento) => (
              <MenuItem key={evento.id} value={evento.id}>
                {evento.nombre}
              </MenuItem>
            ))}
          </TextField>

          <Button
            variant="contained"
            onClick={handleRegistrar}
            sx={{ minHeight: 56 }}
          >
            Registrar inscripción
          </Button>
        </Box>

        {participantes.length === 0 && (
          <Typography color="text.secondary" sx={{ mt: 2 }}>
            Primero debes registrar participantes.
          </Typography>
        )}

        {eventos.length === 0 && (
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Primero debes registrar eventos.
          </Typography>
        )}
      </Paper>

      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Participantes inscritos
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Participante</strong>
              </TableCell>
              <TableCell>
                <strong>Evento</strong>
              </TableCell>
              <TableCell>
                <strong>Fecha de inscripción</strong>
              </TableCell>
              <TableCell align="center">
                <strong>Acciones</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {inscripciones.length > 0 ? (
              inscripciones.map((inscripcion) => (
                <TableRow key={inscripcion.id}>
                  <TableCell>
                    {inscripcion.nombres} {inscripcion.apellidos}
                  </TableCell>

                  <TableCell>{inscripcion.nombreEvento}</TableCell>

                  <TableCell>{inscripcion.fechaInscripcion}</TableCell>

                  <TableCell align="center">
                    <Button
                      color="error"
                      variant="outlined"
                      size="small"
                      onClick={() => handleEliminar(inscripcion.id)}
                    >
                      Eliminar
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  Todavía no hay inscripciones registradas.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default Inscripciones;
