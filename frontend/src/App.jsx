import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";
import GroupsIcon from "@mui/icons-material/Groups";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import HowToRegIcon from "@mui/icons-material/HowToReg";

import Inicio from "./pages/inicio";
import Eventos from "./pages/Eventos";
import Participantes from "./pages/Participantes";
import Inscripciones from "./pages/Inscripciones";

const anchoMenu = 240;

function InicioDashboard() {
  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Bienvenido a EVENTOS UC
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Organiza, administra y participa en los eventos de nuestra universidad.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <EventIcon color="primary" sx={{ fontSize: 45 }} />
              <Typography variant="h6" fontWeight="bold">
                Eventos
              </Typography>
              <Typography color="text.secondary">
                Consulta y administra los eventos universitarios.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <GroupsIcon color="primary" sx={{ fontSize: 45 }} />
              <Typography variant="h6" fontWeight="bold">
                Participantes
              </Typography>
              <Typography color="text.secondary">
                Gestiona los participantes inscritos.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <EventAvailableIcon color="primary" sx={{ fontSize: 45 }} />
              <Typography variant="h6" fontWeight="bold">
                Inscripciones
              </Typography>
              <Typography color="text.secondary">
                Administra las inscripciones a los eventos.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

function App() {
  const opciones = [
    { texto: "Inicio", ruta: "/", icono: <EventIcon /> },
    { texto: "Eventos", ruta: "/eventos", icono: <EventAvailableIcon /> },
    { texto: "Participantes", ruta: "/participantes", icono: <GroupsIcon /> },
    { texto: "Inscripciones", ruta: "/inscripciones", icono: <HowToRegIcon /> },
  ];

  return (
    <BrowserRouter>
      <Box
        sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f4f6fa" }}
      >
        <Drawer
          variant="permanent"
          sx={{
            width: anchoMenu,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: anchoMenu,
              boxSizing: "border-box",
              backgroundColor: "#142b4a",
              color: "white",
            },
          }}
        >
          <Toolbar>
            <Typography variant="h5" fontWeight="bold">
              EVENTOS UC
            </Typography>
          </Toolbar>

          <List>
            {opciones.map((opcion) => (
              <ListItem key={opcion.ruta} disablePadding>
                <ListItemButton
                  component={Link}
                  to={opcion.ruta}
                  sx={{ color: "white", gap: 2 }}
                >
                  {opcion.icono}
                  <ListItemText primary={opcion.texto} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>

        <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
          <Routes>
            <Route path="/" element={<InicioDashboard />} />
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/eventos" element={<Eventos />} />
            <Route path="/participantes" element={<Participantes />} />
            <Route path="/inscripciones" element={<Inscripciones />} />
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}

export default App;
