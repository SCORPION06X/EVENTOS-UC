const request = require("supertest");
const app = require("../src/app");

describe("Pruebas de la API EVENTOS UC", () => {
  test("debe comprobar que el servidor está funcionando", async () => {
    const respuesta = await request(app).get("/");

    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.estado).toBe("Servidor funcionando correctamente");
  });

  test("debe comprobar que la API está activa", async () => {
    const respuesta = await request(app).get("/api/estado");

    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.mensaje).toBe("API de EVENTOS UC activa");
  });
});
