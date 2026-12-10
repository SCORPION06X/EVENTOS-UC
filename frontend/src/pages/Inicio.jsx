import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  CircularProgress,
  Alert,
  Button,
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import GroupsIcon from "@mui/icons-material/Groups";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DashboardIcon from "@mui/icons-material/Dashboard";

import { obtenerEventos } from "../services/eventoService";
import { obtenerParticipantes } from "../services/participanteService";
import { obtenerInscripciones } from "../services/inscripcionService";

function Inicio() {
  const navigate = useNavigate();

  const [estadisticas, setEstadisticas] = useState({
    eventos: 0,
    participantes: 0,
    inscripciones: 0,
  });

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Consultar estadísticas desde MySQL
  const cargarEstadisticas = async () => {
    try {
      setCargando(true);
      setError("");

      const [eventos, participantes, inscripciones] = await Promise.all([
        obtenerEventos(),
        obtenerParticipantes(),
        obtenerInscripciones(),
      ]);

      setEstadisticas({
        eventos: eventos.length,
        participantes: participantes.length,
        inscripciones: inscripciones.length,
      });
    } catch (error) {
      console.error("Error al cargar estadísticas:", error);

      setError(
        "No se pudieron cargar las estadísticas. Verifica que el servidor esté funcionando.",
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  // Tarjetas de indicadores
  const indicadores = [
    {
      titulo: "Eventos registrados",
      cantidad: estadisticas.eventos,
      icono: <CalendarMonthIcon sx={{ fontSize: 38 }} />,
      color: "#1976D2",
      fondo: "#E3F2FD",
    },
    {
      titulo: "Participantes",
      cantidad: estadisticas.participantes,
      icono: <GroupsIcon sx={{ fontSize: 38 }} />,
      color: "#2E7D32",
      fondo: "#E8F5E9",
    },
    {
      titulo: "Inscripciones",
      cantidad: estadisticas.inscripciones,
      icono: <EventAvailableIcon sx={{ fontSize: 38 }} />,
      color: "#ED6C02",
      fondo: "#FFF3E0",
    },
  ];

  // Accesos rápidos
  const accesos = [
    {
      titulo: "Gestionar eventos",
      descripcion:
        "Registra, consulta, edita y administra los eventos universitarios.",
      icono: <CalendarMonthIcon />,
      ruta: "/eventos",
    },
    {
      titulo: "Gestionar participantes",
      descripcion: "Registra y administra los participantes de la universidad.",
      icono: <GroupsIcon />,
      ruta: "/participantes",
    },
    {
      titulo: "Gestionar inscripciones",
      descripcion: "Inscribe participantes y consulta los eventos registrados.",
      icono: <EventAvailableIcon />,
      ruta: "/inscripciones",
    },
  ];

  return (
    <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}>
      {/* Bienvenida */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
          <DashboardIcon color="primary" fontSize="large" />

          <Typography variant="h4" fontWeight="bold" color="text.primary">
            Bienvenido a EVENTOS UC
          </Typography>
        </Stack>

        <Typography color="text.secondary">
          Sistema de Gestión de Eventos Universitarios. Organiza, administra y
          participa en los eventos de nuestra universidad.
        </Typography>
      </Box>

      {/* Mensaje de error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Indicadores */}
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
        Resumen general
      </Typography>

      {cargando ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            p: 4,
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: 3,
            mb: 5,
          }}
        >
          {indicadores.map((indicador) => (
            <Card
              key={indicador.titulo}
              elevation={2}
              sx={{
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                height: "100%",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Box>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      fontWeight="medium"
                    >
                      {indicador.titulo}
                    </Typography>

                    <Typography
                      variant="h3"
                      fontWeight="bold"
                      sx={{ mt: 1, color: indicador.color }}
                    >
                      {indicador.cantidad}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      width: 65,
                      height: 65,
                      borderRadius: 3,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: indicador.fondo,
                      color: indicador.color,
                    }}
                  >
                    {indicador.icono}
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Accesos rápidos */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Accesos rápidos
        </Typography>

        <Typography color="text.secondary" variant="body2">
          Selecciona un módulo para comenzar a trabajar.
        </Typography>
      </Box>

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
        {accesos.map((acceso) => (
          <Card
            key={acceso.ruta}
            elevation={2}
            sx={{
              borderRadius: 3,
              minHeight: 320,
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
            <CardContent
              sx={{
                p: 3,
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
              }}
            >
              <Box
                sx={{
                  width: 55,
                  height: 55,
                  borderRadius: 2,
                  backgroundColor: "#E3F2FD",
                  color: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 2,
                  "& svg": {
                    fontSize: 32,
                  },
                }}
              >
                {acceso.icono}
              </Box>

              <Typography variant="h6" fontWeight="bold" gutterBottom>
                {acceso.titulo}
              </Typography>

              <Typography
                color="text.secondary"
                variant="body2"
                sx={{ lineHeight: 1.7, flexGrow: 1 }}
              >
                {acceso.descripcion}
              </Typography>

              <Button
                variant="outlined"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate(acceso.ruta)}
                sx={{
                  mt: "auto",
                  alignSelf: "flex-start",
                  borderRadius: 2,
                }}
              >
                Ingresar
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Acción para actualizar */}
      <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
        <Button
          startIcon={<DashboardIcon />}
          onClick={cargarEstadisticas}
          disabled={cargando}
        >
          Actualizar estadísticas
        </Button>
      </Stack>
    </Box>
  );
}

export default Inicio;
