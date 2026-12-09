import { useState, useEffect } from "react";

import {
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  Grid,
  Stack,
  Chip,
  CircularProgress,
  Alert,
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import {
  obtenerEventos,
  registrarEvento,
  actualizarEvento,
  eliminarEvento,
} from "../services/eventoService";

function normalizarFecha(fecha) {
  if (!fecha) return "";

  if (typeof fecha === "string") {
    return fecha.slice(0, 10);
  }

  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
}

function Eventos() {
  const [eventos, setEventos] = useState([]);
  const [eventoEditando, setEventoEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [formulario, setFormulario] = useState({
    nombre: "",
    descripcion: "",
    fecha: "",
    lugar: "",
    capacidad: "",
  });

  // Consultar eventos desde MySQL
  const cargarEventos = async () => {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerEventos();

      setEventos(datos);
    } catch (error) {
      console.error("Error al cargar eventos:", error);

      setError(
        error.response?.data?.mensaje ||
          "No se pudieron cargar los eventos. Verifica que el servidor esté funcionando.",
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEventos();
  }, []);

  // Capturar cambios del formulario
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  };

  // Limpiar formulario
  const limpiarFormulario = () => {
    setFormulario({
      nombre: "",
      descripcion: "",
      fecha: "",
      lugar: "",
      capacidad: "",
    });

    setEventoEditando(null);
  };

  // Registrar o actualizar evento en MySQL
  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (
      !formulario.nombre.trim() ||
      !formulario.fecha ||
      !formulario.lugar.trim() ||
      !formulario.capacidad ||
      Number(formulario.capacidad) < 1 ||
      !Number.isInteger(Number(formulario.capacidad))
    ) {
      alert("Completa correctamente todos los campos obligatorios.");
      return;
    }

    const datosEvento = {
      ...formulario,
      capacidad: Number(formulario.capacidad),
    };

    try {
      if (eventoEditando !== null) {
        await actualizarEvento(eventoEditando, datosEvento);

        alert("Evento actualizado correctamente.");
      } else {
        await registrarEvento(datosEvento);

        alert("Evento registrado correctamente.");
      }

      limpiarFormulario();
      await cargarEventos();
    } catch (error) {
      console.error("Error al guardar evento:", error);

      alert(
        error.response?.data?.mensaje ||
          "No se pudo guardar el evento. Inténtalo nuevamente.",
      );
    }
  };

  // Cargar evento para editar
  const editarEvento = (evento) => {
    setEventoEditando(evento.id);

    setFormulario({
      nombre: evento.nombre,
      descripcion: evento.descripcion || "",
      fecha: normalizarFecha(evento.fecha),
      lugar: evento.lugar,
      capacidad: String(evento.capacidad),
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Eliminar evento de MySQL
  const borrarEvento = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de que deseas eliminar este evento?",
    );

    if (!confirmar) return;

    try {
      await eliminarEvento(id);

      if (eventoEditando === id) {
        limpiarFormulario();
      }

      alert("Evento eliminado correctamente.");

      await cargarEventos();
    } catch (error) {
      console.error("Error al eliminar evento:", error);

      alert(
        error.response?.data?.mensaje ||
          "No se pudo eliminar el evento. Verifica si tiene inscripciones.",
      );
    }
  };

  return (
    <Box>
      {/* Encabezado */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Gestión de Eventos
          </Typography>

          <Typography color="text.secondary">
            Registra, consulta, edita y elimina eventos universitarios.
          </Typography>
        </Box>

        <Chip
          icon={<EventIcon />}
          label={`${eventos.length} eventos registrados`}
          color="primary"
          variant="outlined"
        />
      </Stack>

      {/* Mensaje de error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Formulario */}
      <Card sx={{ borderRadius: 3, mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
            {eventoEditando !== null ? (
              <EditIcon color="primary" />
            ) : (
              <EventAvailableIcon color="primary" />
            )}

            <Typography variant="h6" fontWeight="bold">
              {eventoEditando !== null
                ? "Editar evento"
                : "Registrar nuevo evento"}
            </Typography>
          </Stack>

          <Box component="form" onSubmit={manejarEnvio}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Nombre del evento"
                  name="nombre"
                  value={formulario.nombre}
                  onChange={manejarCambio}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Fecha del evento"
                  name="fecha"
                  type="date"
                  value={formulario.fecha}
                  onChange={manejarCambio}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Descripción del evento"
                  name="descripcion"
                  value={formulario.descripcion}
                  onChange={manejarCambio}
                  multiline
                  rows={3}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Lugar"
                  name="lugar"
                  value={formulario.lugar}
                  onChange={manejarCambio}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Capacidad de participantes"
                  name="capacidad"
                  type="number"
                  value={formulario.capacidad}
                  onChange={manejarCambio}
                  inputProps={{ min: 1, step: 1 }}
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <Stack direction="row" spacing={2}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    startIcon={
                      eventoEditando !== null ? (
                        <EditIcon />
                      ) : (
                        <EventAvailableIcon />
                      )
                    }
                  >
                    {eventoEditando !== null
                      ? "Guardar cambios"
                      : "Registrar evento"}
                  </Button>

                  {eventoEditando !== null && (
                    <Button
                      variant="outlined"
                      color="inherit"
                      onClick={limpiarFormulario}
                    >
                      Cancelar
                    </Button>
                  )}
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      {/* Lista de eventos */}
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
        Eventos registrados
      </Typography>

      {cargando ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
          <CircularProgress />
        </Box>
      ) : eventos.length === 0 ? (
        <Card sx={{ borderRadius: 3, textAlign: "center", p: 4 }}>
          <EventIcon sx={{ fontSize: 55, color: "text.secondary", mb: 1 }} />

          <Typography variant="h6">
            Todavía no hay eventos registrados
          </Typography>

          <Typography color="text.secondary">
            Utiliza el formulario para agregar tu primer evento.
          </Typography>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {eventos.map((evento) => (
            <Grid item xs={12} md={6} lg={4} key={evento.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Chip
                    label="Evento registrado"
                    color="success"
                    size="small"
                    sx={{ mb: 2 }}
                  />

                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {evento.nombre}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mb: 1 }}>
                    <strong>Fecha:</strong> {normalizarFecha(evento.fecha)}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mb: 1 }}>
                    <strong>Lugar:</strong> {evento.lugar}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mb: 1 }}>
                    <strong>Capacidad:</strong> {evento.capacidad} personas
                  </Typography>

                  <Typography sx={{ mt: 2 }}>
                    {evento.descripcion || "Sin descripción."}
                  </Typography>
                </CardContent>

                <Box sx={{ p: 2, pt: 0 }}>
                  <Stack direction="row" spacing={1}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<EditIcon />}
                      onClick={() => editarEvento(evento)}
                    >
                      Editar
                    </Button>

                    <Button
                      fullWidth
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => borrarEvento(evento.id)}
                    >
                      Eliminar
                    </Button>
                  </Stack>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default Eventos;
