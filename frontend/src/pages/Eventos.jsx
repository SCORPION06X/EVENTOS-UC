import { useState, useEffect } from "react";

import {
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  Stack,
  Chip,
  CircularProgress,
  Alert,
  InputAdornment,
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import SearchIcon from "@mui/icons-material/Search";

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

// Normalizar texto para buscar sin distinguir tildes ni mayúsculas.
function normalizarTexto(texto = "") {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function Eventos() {
  const [eventos, setEventos] = useState([]);
  const [eventoEditando, setEventoEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");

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

  // Filtrar eventos por nombre
  const eventosFiltrados = eventos.filter((evento) =>
    normalizarTexto(evento.nombre).includes(normalizarTexto(busqueda)),
  );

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
    <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}>
      {/* Encabezado */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography
            variant="h4"
            fontWeight="bold"
            color="text.primary"
            gutterBottom
          >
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
          sx={{ fontWeight: 600 }}
        />
      </Stack>

      {/* Mensaje de error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Formulario */}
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

          <Box
            component="form"
            onSubmit={manejarEnvio}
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
              fullWidth
              label="Nombre del evento"
              name="nombre"
              value={formulario.nombre}
              onChange={manejarCambio}
              required
            />

            <TextField
              fullWidth
              label="Fecha del evento"
              name="fecha"
              type="date"
              value={formulario.fecha}
              onChange={manejarCambio}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              required
            />

            <TextField
              fullWidth
              label="Lugar"
              name="lugar"
              value={formulario.lugar}
              onChange={manejarCambio}
              required
            />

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

            <TextField
              fullWidth
              label="Descripción del evento"
              name="descripcion"
              value={formulario.descripcion}
              onChange={manejarCambio}
              multiline
              rows={3}
              sx={{ gridColumn: { xs: "auto", sm: "1 / -1" } }}
            />

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ gridColumn: { xs: "auto", sm: "1 / -1" } }}
            >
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
                sx={{
                  borderRadius: 2,
                  px: 3,
                  fontWeight: "bold",
                }}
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
                  size="large"
                  sx={{ borderRadius: 2 }}
                >
                  Cancelar
                </Button>
              )}
            </Stack>
          </Box>
        </CardContent>
      </Card>

      {/* Lista de eventos */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Eventos registrados
        </Typography>

        <Typography color="text.secondary" variant="body2">
          Consulta y administra los eventos disponibles.
        </Typography>
      </Box>

      {/* Barra de búsqueda */}
      {!cargando && eventos.length > 0 && (
        <TextField
          fullWidth
          placeholder="Buscar evento por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          sx={{ mb: 3 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
      )}

      {cargando ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            p: 5,
          }}
        >
          <CircularProgress />
        </Box>
      ) : eventos.length === 0 ? (
        <Card
          sx={{
            borderRadius: 3,
            textAlign: "center",
            p: 4,
          }}
        >
          <EventIcon
            sx={{
              fontSize: 55,
              color: "text.secondary",
              mb: 1,
            }}
          />

          <Typography variant="h6">
            Todavía no hay eventos registrados
          </Typography>

          <Typography color="text.secondary">
            Utiliza el formulario para agregar tu primer evento.
          </Typography>
        </Card>
      ) : eventosFiltrados.length === 0 ? (
        <Alert severity="info" sx={{ borderRadius: 2 }}>
          No se encontraron eventos con el nombre "{busqueda}". Intenta con otra
          palabra.
        </Alert>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(3, minmax(0, 1fr))",
            },
            gap: 3,
          }}
        >
          {eventosFiltrados.map((evento) => (
            <Card
              key={evento.id}
              elevation={2}
              sx={{
                borderRadius: 3,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                border: "1px solid",
                borderColor: "divider",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 5,
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Chip
                  label="Evento registrado"
                  color="success"
                  size="small"
                  sx={{ mb: 2, fontWeight: 600 }}
                />

                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                  sx={{ overflowWrap: "anywhere" }}
                >
                  {evento.nombre}
                </Typography>

                <Stack spacing={1.5} sx={{ mt: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <EventIcon color="primary" fontSize="small" />
                    <Typography variant="body2" color="text.secondary">
                      <strong>Fecha:</strong> {normalizarFecha(evento.fecha)}
                    </Typography>
                  </Stack>

                  <Typography variant="body2" color="text.secondary">
                    <strong>Lugar:</strong> {evento.lugar}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    <strong>Capacidad:</strong> {evento.capacidad} personas
                  </Typography>
                </Stack>

                <Typography
                  variant="body2"
                  sx={{
                    mt: 2.5,
                    lineHeight: 1.7,
                    overflowWrap: "anywhere",
                  }}
                >
                  {evento.descripcion || "Sin descripción."}
                </Typography>
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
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
          ))}
        </Box>
      )}
    </Box>
  );
}

export default Eventos;
