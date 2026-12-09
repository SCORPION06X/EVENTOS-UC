require("dotenv").config();

const app = require("./src/app");
const { probarConexion } = require("./src/config/db");

const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, async () => {
  console.log(`Servidor EVENTOS UC funcionando en http://localhost:${PORT}`);

  await probarConexion();
});
