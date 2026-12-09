jest.mock("../src/models/inscripcionModel", () => ({
  obtenerInscripciones: jest.fn(),
  crearInscripcion: jest.fn(),
  eliminarInscripcion: jest.fn(),
}));

const request = require("supertest");
const app = require("../src/app");
const Inscripcion = require("../src/models/inscripcionModel");

describe("Pruebas de rutas de inscripciones", () => {
  test("debe obtener la lista de inscripciones correctamente", async () => {
    const inscripcionesFicticias = [
      {
        id: 1,
        participanteId: 1,
        eventoId: 1,
        nombres: "Juan",
        apellidos: "Pérez",
        nombreEvento: "Congreso de Tecnología 2026",
      },
    ];

    Inscripcion.obtenerInscripciones.mockResolvedValue(inscripcionesFicticias);

    const respuesta = await request(app).get("/api/inscripciones");

    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.datos).toEqual(inscripcionesFicticias);
    expect(Inscripcion.obtenerInscripciones).toHaveBeenCalled();
  });

  test("debe registrar una inscripción correctamente", async () => {
    Inscripcion.crearInscripcion.mockResolvedValue(15);

    const respuesta = await request(app).post("/api/inscripciones").send({
      participanteId: 1,
      eventoId: 1,
    });

    expect(respuesta.statusCode).toBe(201);
    expect(respuesta.body.id).toBe(15);
    expect(Inscripcion.crearInscripcion).toHaveBeenCalledWith({
      participanteId: 1,
      eventoId: 1,
    });
  });

  test("no debe permitir inscripciones duplicadas", async () => {
    Inscripcion.crearInscripcion.mockRejectedValue({
      code: "ER_DUP_ENTRY",
    });

    const respuesta = await request(app).post("/api/inscripciones").send({
      participanteId: 1,
      eventoId: 1,
    });

    expect(respuesta.statusCode).toBe(409);
    expect(respuesta.body.mensaje).toBe(
      "Este participante ya está inscrito en ese evento.",
    );
  });

  test("no debe permitir inscripciones cuando el evento está lleno", async () => {
    Inscripcion.crearInscripcion.mockRejectedValue(
      new Error("EVENTO_SIN_CUPOS"),
    );

    const respuesta = await request(app).post("/api/inscripciones").send({
      participanteId: 1,
      eventoId: 1,
    });

    expect(respuesta.statusCode).toBe(409);
    expect(respuesta.body.mensaje).toBe(
      "Este evento ya no tiene cupos disponibles.",
    );
  });
});
