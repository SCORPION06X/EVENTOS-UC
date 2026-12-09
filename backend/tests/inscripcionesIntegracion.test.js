process.env.DB_NAME = "eventos_uc_test";

const { db } = require("../src/config/db");
const Evento = require("../src/models/eventoModel");
const Participante = require("../src/models/participanteModel");
const Inscripcion = require("../src/models/inscripcionModel");

describe("Integración de inscripciones con MySQL", () => {
  let eventoId;
  let participanteId;
  let inscripcionId;

  const correoPrueba = `inscripcion_${Date.now()}@test.com`;

  beforeAll(async () => {
    eventoId = await Evento.crearEvento({
      nombre: "Evento de prueba de inscripciones",
      descripcion: "Prueba de integración",
      fecha: "2027-07-15",
      lugar: "Universidad Continental",
      capacidad: 5,
    });

    participanteId = await Participante.crearParticipante({
      nombres: "María",
      apellidos: "García",
      correo: correoPrueba,
      telefono: "999888777",
    });
  });

  afterAll(async () => {
    if (inscripcionId) {
      await Inscripcion.eliminarInscripcion(inscripcionId);
    }

    if (participanteId) {
      await Participante.eliminarParticipante(participanteId);
    }

    if (eventoId) {
      await Evento.eliminarEvento(eventoId);
    }

    await db.end();
  });

  test("debe registrar una inscripción en MySQL", async () => {
    inscripcionId = await Inscripcion.crearInscripcion({
      participanteId,
      eventoId,
    });

    expect(inscripcionId).toBeGreaterThan(0);
  });

  test("debe consultar la inscripción registrada", async () => {
    const inscripciones = await Inscripcion.obtenerInscripciones();

    const inscripcion = inscripciones.find((item) => item.id === inscripcionId);

    expect(inscripcion).toBeDefined();
    expect(inscripcion.participanteId).toBe(participanteId);
    expect(inscripcion.eventoId).toBe(eventoId);
    expect(inscripcion.nombreEvento).toBe("Evento de prueba de inscripciones");
  });

  test("no debe permitir inscripciones duplicadas", async () => {
    await expect(
      Inscripcion.crearInscripcion({
        participanteId,
        eventoId,
      }),
    ).rejects.toMatchObject({
      code: "ER_DUP_ENTRY",
    });
  });

  test("debe eliminar la inscripción registrada", async () => {
    const resultado = await Inscripcion.eliminarInscripcion(inscripcionId);

    expect(resultado).toBe(1);

    inscripcionId = null;
  });
});
