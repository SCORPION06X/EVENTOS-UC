import { Box, Typography } from "@mui/material";

function PageHeader({ titulo, descripcion, accion }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 2,
        mb: 4,
      }}
    >
      <Box>
        <Typography
          variant="h4"
          fontWeight="bold"
          color="text.primary"
          gutterBottom
        >
          {titulo}
        </Typography>

        <Typography color="text.secondary">{descripcion}</Typography>
      </Box>

      {accion && <Box>{accion}</Box>}
    </Box>
  );
}

export default PageHeader;
