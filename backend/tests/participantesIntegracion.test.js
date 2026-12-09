process.env.DB_NAME = "eventos_uc_test";

const { db } = require("../src/config/db");
const Participante = require("../src/models/participanteModel");

describe("Integración CRUD de participantes con MySQL", () => {
  let participanteId;

  const correoPrueba = `prueba_${Date.now()}@test.com`;

  afterAll(async () => {
    await db.end();
  });

  test("debe registrar un participante en MySQL", async () => {
    const nuevoParticipante = {
      nombres: "Juan",
      apellidos: "Pérez",
      correo: correoPrueba,
      telefono: "999888777",
    };

    participanteId = await Participante.crearParticipante(nuevoParticipante);

    expect(participanteId).toBeGreaterThan(0);
  });

  test("debe consultar el participante registrado", async () => {
    const participante =
      await Participante.obtenerParticipantePorId(participanteId);

    expect(participante).toBeDefined();
    expect(participante.nombres).toBe("Juan");
    expect(participante.correo).toBe(correoPrueba);
  });

  test("debe actualizar el participante registrado", async () => {
    const filasActualizadas = await Participante.actualizarParticipante(
      participanteId,
      {
        nombres: "Juan Carlos",
        apellidos: "Pérez López",
        correo: correoPrueba,
        telefono: "987654321",
      },
    );

    expect(filasActualizadas).toBe(1);
  });

  test("debe eliminar el participante registrado", async () => {
    const filasEliminadas =
      await Participante.eliminarParticipante(participanteId);

    expect(filasEliminadas).toBe(1);
  });
});
