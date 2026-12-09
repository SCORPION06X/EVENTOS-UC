jest.mock("../src/models/eventoModel", () => ({
  obtenerEventos: jest.fn(),
  crearEvento: jest.fn(),
  obtenerEventoPorId: jest.fn(),
  actualizarEvento: jest.fn(),
  eliminarEvento: jest.fn(),
}));

const request = require("supertest");
const app = require("../src/app");
const Evento = require("../src/models/eventoModel");

describe("Pruebas de rutas de eventos", () => {
  test("debe obtener la lista de eventos correctamente", async () => {
    const eventosFicticios = [
      {
        id: 1,
        nombre: "Congreso de Tecnología 2026",
        fecha: "2026-12-20",
        lugar: "Auditorio Universidad Continental",
        capacidad: 100,
      },
    ];

    Evento.obtenerEventos.mockResolvedValue(eventosFicticios);

    const respuesta = await request(app).get("/api/eventos");

    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.datos).toEqual(eventosFicticios);
    expect(Evento.obtenerEventos).toHaveBeenCalled();
  });
});
