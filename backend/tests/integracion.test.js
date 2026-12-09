process.env.DB_NAME = "eventos_uc_test";

const { db } = require("../src/config/db");

describe("Pruebas de integración con MySQL", () => {
  afterAll(async () => {
    await db.end();
  });

  test("debe conectarse correctamente a la base de datos de pruebas", async () => {
    const [resultado] = await db.query("SELECT 1 AS conexion");

    expect(resultado[0].conexion).toBe(1);
  });

  test("debe reconocer las tres tablas del sistema", async () => {
    const [tablas] = await db.query("SHOW TABLES");

    const nombresTablas = tablas.map((tabla) => Object.values(tabla)[0]);

    expect(nombresTablas).toEqual(
      expect.arrayContaining(["eventos", "participantes", "inscripciones"]),
    );
  });
});
