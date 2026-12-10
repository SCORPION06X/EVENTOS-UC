import { useState, useEffect } from "react";

import {
  Box,
  Typography,
  Card,
  CardContent,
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
  Chip,
  Stack,
} from "@mui/material";

import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PageHeader from "../components/PageHeader";
import ConfirmDialog from "../components/ConfirmDialog";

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
  const [dialogoAbierto, setDialogoAbierto] = useState(false);
  const [inscripcionPorEliminar, setInscripcionPorEliminar] = useState(null);
  // Consultar información desde MySQL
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

  // Registrar una nueva inscripción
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

  // Eliminar inscripción
  // Abrir ventana de confirmación
  const handleEliminar = (id) => {
    setInscripcionPorEliminar(id);
    setDialogoAbierto(true);
  };

  // Confirmar eliminación de la inscripción
  const confirmarEliminacion = async () => {
    const id = inscripcionPorEliminar;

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
    } finally {
      setDialogoAbierto(false);
      setInscripcionPorEliminar(null);
    }
  };

  if (cargando) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 5,
        }}
      >
        <CircularProgress />

        <Typography sx={{ mt: 2 }} color="text.secondary">
          Cargando inscripciones...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}>
      {/* Encabezado reutilizable */}
      <PageHeader
        titulo="Gestión de Inscripciones"
        descripcion="Registra participantes en los eventos de la Universidad Continental."
        accion={
          <Chip
            icon={<GroupsIcon />}
            label={`${inscripciones.length} inscripciones registradas`}
            color="primary"
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        }
      />

      {/* Mensajes */}
      {mensaje && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {mensaje}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Formulario de inscripción */}
      <Card
        elevation={2}
        sx={{
          borderRadius: 3,
          mb: 5,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{ mb: 3 }}
          >
            <PersonAddIcon color="primary" />

            <Typography variant="h6" fontWeight="bold">
              Registrar nueva inscripción
            </Typography>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              gap: 2,
            }}
          >
            <TextField
              select
              fullWidth
              label="Seleccionar participante"
              value={participanteId}
              onChange={(e) => setParticipanteId(e.target.value)}
            >
              {participantes.map((participante) => (
                <MenuItem key={participante.id} value={participante.id}>
                  {participante.nombres} {participante.apellidos}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              fullWidth
              label="Seleccionar evento"
              value={eventoId}
              onChange={(e) => setEventoId(e.target.value)}
            >
              {eventos.map((evento) => (
                <MenuItem key={evento.id} value={evento.id}>
                  {evento.nombre}
                </MenuItem>
              ))}
            </TextField>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ gridColumn: { xs: "auto", sm: "1 / -1" } }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<EventAvailableIcon />}
                onClick={handleRegistrar}
                disabled={participantes.length === 0 || eventos.length === 0}
                sx={{
                  borderRadius: 2,
                  px: 3,
                  fontWeight: "bold",
                }}
              >
                Registrar inscripción
              </Button>
            </Stack>
          </Box>

          {participantes.length === 0 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              Primero debes registrar participantes.
            </Alert>
          )}

          {eventos.length === 0 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              Primero debes registrar eventos.
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Tabla de participantes inscritos */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Participantes inscritos
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Consulta los participantes registrados en cada evento.
        </Typography>
      </Box>

      <TableContainer
        component={Card}
        elevation={2}
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          overflowX: "auto",
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "action.hover" }}>
              <TableCell sx={{ fontWeight: "bold" }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <GroupsIcon color="primary" fontSize="small" />
                  Participante
                </Stack>
              </TableCell>

              <TableCell sx={{ fontWeight: "bold" }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <EventIcon color="primary" fontSize="small" />
                  Evento
                </Stack>
              </TableCell>

              <TableCell sx={{ fontWeight: "bold" }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <CalendarMonthIcon color="primary" fontSize="small" />
                  Fecha de inscripción
                </Stack>
              </TableCell>

              <TableCell align="center" sx={{ fontWeight: "bold" }}>
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {inscripciones.length > 0 ? (
              inscripciones.map((inscripcion) => (
                <TableRow
                  key={inscripcion.id}
                  hover
                  sx={{
                    "&:last-child td": {
                      borderBottom: 0,
                    },
                  }}
                >
                  <TableCell>
                    <Typography fontWeight={600}>
                      {inscripcion.nombres} {inscripcion.apellidos}
                    </Typography>
                  </TableCell>

                  <TableCell>{inscripcion.nombreEvento}</TableCell>

                  <TableCell>{inscripcion.fechaInscripcion}</TableCell>

                  <TableCell align="center">
                    <Button
                      color="error"
                      variant="outlined"
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleEliminar(inscripcion.id)}
                      sx={{ borderRadius: 2 }}
                    >
                      Eliminar
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 5 }}>
                  <EventIcon
                    sx={{
                      fontSize: 45,
                      color: "text.secondary",
                      mb: 1,
                    }}
                  />

                  <Typography fontWeight="medium">
                    Todavía no hay inscripciones registradas.
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    Utiliza el formulario para registrar la primera inscripción.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {/* Ventana de confirmación para eliminar inscripciones */}
      <ConfirmDialog
        open={dialogoAbierto}
        titulo="¿Eliminar esta inscripción?"
        mensaje="¿Estás seguro de que deseas eliminar esta inscripción? Esta acción no se puede deshacer."
        onCancelar={() => {
          setDialogoAbierto(false);
          setInscripcionPorEliminar(null);
        }}
        onConfirmar={confirmarEliminacion}
      />
    </Box>
  );
}

export default Inscripciones;
