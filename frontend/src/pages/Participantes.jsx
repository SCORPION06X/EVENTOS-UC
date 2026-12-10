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
} from "@mui/material";

import GroupsIcon from "@mui/icons-material/Groups";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import PageHeader from "../components/PageHeader";
import ConfirmDialog from "../components/ConfirmDialog";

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
  const [dialogoAbierto, setDialogoAbierto] = useState(false);
  const [participantePorEliminar, setParticipantePorEliminar] = useState(null);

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
  // Abrir ventana de confirmación
  const borrarParticipante = (id) => {
    setParticipantePorEliminar(id);
    setDialogoAbierto(true);
  };

  // Confirmar eliminación del participante
  const confirmarEliminacion = async () => {
    const id = participantePorEliminar;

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
    } finally {
      setDialogoAbierto(false);
      setParticipantePorEliminar(null);
    }
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}>
      {/* Encabezado reutilizable */}
      <PageHeader
        titulo="Gestión de Participantes"
        descripcion="Registra y administra los participantes de los eventos universitarios."
        accion={
          <Chip
            icon={<GroupsIcon />}
            label={`${participantes.length} participantes`}
            color="primary"
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        }
      />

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
            {participanteEditando !== null ? (
              <EditIcon color="primary" />
            ) : (
              <PersonAddIcon color="primary" />
            )}

            <Typography variant="h6" fontWeight="bold">
              {participanteEditando !== null
                ? "Editar participante"
                : "Registrar nuevo participante"}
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
              label="Nombres"
              name="nombres"
              value={formulario.nombres}
              onChange={manejarCambio}
              required
            />

            <TextField
              fullWidth
              label="Apellidos"
              name="apellidos"
              value={formulario.apellidos}
              onChange={manejarCambio}
              required
            />

            <TextField
              fullWidth
              label="Correo electrónico"
              name="correo"
              type="email"
              value={formulario.correo}
              onChange={manejarCambio}
              required
            />

            <TextField
              fullWidth
              label="Teléfono"
              name="telefono"
              value={formulario.telefono}
              onChange={manejarCambio}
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
                  participanteEditando !== null ? (
                    <EditIcon />
                  ) : (
                    <PersonAddIcon />
                  )
                }
                sx={{
                  borderRadius: 2,
                  px: 3,
                  fontWeight: "bold",
                }}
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
                  size="large"
                  sx={{ borderRadius: 2 }}
                >
                  Cancelar
                </Button>
              )}
            </Stack>
            {/* Ventana de confirmación para eliminar participantes */}
            <ConfirmDialog
              open={dialogoAbierto}
              titulo="¿Eliminar este participante?"
              mensaje="¿Estás seguro de que deseas eliminar este participante? Esta acción no se puede deshacer."
              onCancelar={() => {
                setDialogoAbierto(false);
                setParticipantePorEliminar(null);
              }}
              onConfirmar={confirmarEliminacion}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Lista de participantes */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Participantes registrados
        </Typography>

        <Typography color="text.secondary" variant="body2">
          Consulta y administra los participantes registrados.
        </Typography>
      </Box>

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
      ) : participantes.length === 0 ? (
        <Card
          sx={{
            borderRadius: 3,
            textAlign: "center",
            p: 4,
          }}
        >
          <GroupsIcon
            sx={{
              fontSize: 55,
              color: "text.secondary",
              mb: 1,
            }}
          />

          <Typography variant="h6">
            Todavía no hay participantes registrados
          </Typography>

          <Typography color="text.secondary">
            Utiliza el formulario para registrar al primer participante.
          </Typography>
        </Card>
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
          {participantes.map((participante) => (
            <Card
              key={participante.id}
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
                  label="Participante registrado"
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
                  {participante.nombres} {participante.apellidos}
                </Typography>

                <Stack spacing={1.5} sx={{ mt: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="flex-start">
                    <EmailIcon color="primary" fontSize="small" />

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ overflowWrap: "anywhere" }}
                    >
                      {participante.correo}
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1} alignItems="center">
                    <PhoneIcon color="primary" fontSize="small" />

                    <Typography variant="body2" color="text.secondary">
                      {participante.telefono || "No registrado"}
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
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
              </Box>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default Participantes;
