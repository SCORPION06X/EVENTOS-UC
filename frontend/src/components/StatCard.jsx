import { Card, CardContent, Box, Typography } from "@mui/material";

function StatCard({ titulo, valor, icono, color = "primary.main" }) {
  return (
    <Card
      elevation={2}
      sx={{
        borderRadius: 3,
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 5,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box>
            <Typography color="text.secondary" variant="body2">
              {titulo}
            </Typography>

            <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
              {valor}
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
              backgroundColor: "action.hover",
              color,
              "& svg": {
                fontSize: 38,
              },
            }}
          >
            {icono}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default StatCard;
