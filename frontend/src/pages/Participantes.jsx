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

import GroupsIcon from "@mui/icons-material/Groups";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  obtenerParticipantes,
  registrarParticipante,
  actualizarParticipante,
  eliminarParticipante,
} from "../services/participanteService";

function Participantes() {
  const [participantes, setParticipantes] = useState([]);
  const [participanteEditando, setParticipanteEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [formulario, setFormulario] = useState({
    nombres: "",
    apellidos: "",
    correo: "",
    telefono: "",
  });

  // Consultar participantes desde MySQL
  const cargarParticipantes = async () => {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerParticipantes();

      setParticipantes(datos);
    } catch (error) {
      console.error("Error al cargar participantes:", error);

      setError(
        error.response?.data?.mensaje ||
          "No se pudieron cargar los participantes. Verifica que el servidor esté funcionando.",
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarParticipantes();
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
      nombres: "",
      apellidos: "",
      correo: "",
      telefono: "",
    });

    setParticipanteEditando(null);
  };

  // Registrar o actualizar participante en MySQL
  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (
      !formulario.nombres.trim() ||
      !formulario.apellidos.trim() ||
      !formulario.correo.trim()
    ) {
      alert("Completa los campos obligatorios.");
      return;
    }

    const datosParticipante = {
      nombres: formulario.nombres.trim(),
      apellidos: formulario.apellidos.trim(),
      correo: formulario.correo.trim(),
      telefono: formulario.telefono.trim(),
    };

    try {
      if (participanteEditando !== null) {
        await actualizarParticipante(participanteEditando, datosParticipante);

        alert("Participante actualizado correctamente.");
      } else {
        await registrarParticipante(datosParticipante);

        alert("Participante registrado correctamente.");
      }

      limpiarFormulario();
      await cargarParticipantes();
    } catch (error) {
      console.error("Error al guardar participante:", error);

      alert(
        error.response?.data?.mensaje ||
          "No se pudo guardar el participante. Inténtalo nuevamente.",
      );
    }
  };

  // Cargar participante para editar
  const editarParticipante = (participante) => {
    setParticipanteEditando(participante.id);

    setFormulario({
      nombres: participante.nombres,
      apellidos: participante.apellidos,
      correo: participante.correo,
      telefono: participante.telefono || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Eliminar participante de MySQL
  const borrarParticipante = async (id) => {
    const confirmar = window.confirm("¿Deseas eliminar este participante?");

    if (!confirmar) return;

    try {
      await eliminarParticipante(id);

      if (participanteEditando === id) {
        limpiarFormulario();
      }

      alert("Participante eliminado correctamente.");

      await cargarParticipantes();
    } catch (error) {
      console.error("Error al eliminar participante:", error);

      alert(
        error.response?.data?.mensaje ||
          "No se pudo eliminar el participante. Verifica si tiene inscripciones.",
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
            Gestión de Participantes
          </Typography>

          <Typography color="text.secondary">
            Registra y administra los participantes de los eventos
            universitarios.
          </Typography>
        </Box>

        <Chip
          icon={<GroupsIcon />}
          label={`${participantes.length} participantes`}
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
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
            {participanteEditando !== null
              ? "Editar participante"
              : "Registrar nuevo participante"}
          </Typography>

          <Box component="form" onSubmit={manejarEnvio}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Nombres"
                  name="nombres"
                  value={formulario.nombres}
                  onChange={manejarCambio}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Apellidos"
                  name="apellidos"
                  value={formulario.apellidos}
                  onChange={manejarCambio}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Correo electrónico"
                  name="correo"
                  type="email"
                  value={formulario.correo}
                  onChange={manejarCambio}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Teléfono"
                  name="telefono"
                  value={formulario.telefono}
                  onChange={manejarCambio}
                />
              </Grid>

              <Grid item xs={12}>
                <Stack direction="row" spacing={2}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    startIcon={
                      participanteEditando !== null ? (
                        <EditIcon />
                      ) : (
                        <GroupsIcon />
                      )
                    }
                  >
                    {participanteEditando !== null
                      ? "Guardar cambios"
                      : "Registrar participante"}
                  </Button>

                  {participanteEditando !== null && (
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

      {/* Lista de participantes */}
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
        Participantes registrados
      </Typography>

      {cargando ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
          <CircularProgress />
        </Box>
      ) : participantes.length === 0 ? (
        <Card sx={{ borderRadius: 3, textAlign: "center", p: 4 }}>
          <GroupsIcon sx={{ fontSize: 55, color: "text.secondary", mb: 1 }} />

          <Typography variant="h6">
            Todavía no hay participantes registrados
          </Typography>

          <Typography color="text.secondary">
            Utiliza el formulario para registrar al primer participante.
          </Typography>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {participantes.map((participante) => (
            <Grid item xs={12} md={6} lg={4} key={participante.id}>
              <Card sx={{ borderRadius: 3, height: "100%" }}>
                <CardContent>
                  <Chip
                    label="Participante registrado"
                    color="success"
                    size="small"
                    sx={{ mb: 2 }}
                  />

                  <Typography variant="h6" fontWeight="bold">
                    {participante.nombres} {participante.apellidos}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    Correo: {participante.correo}
                  </Typography>

                  <Typography color="text.secondary">
                    Teléfono: {participante.telefono || "No registrado"}
                  </Typography>

                  <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<EditIcon />}
                      onClick={() => editarParticipante(participante)}
                    >
                      Editar
                    </Button>

                    <Button
                      fullWidth
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => borrarParticipante(participante.id)}
                    >
                      Eliminar
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default Participantes;
