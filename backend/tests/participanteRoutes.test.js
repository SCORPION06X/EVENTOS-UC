jest.mock("../src/models/participanteModel", () => ({
  obtenerParticipantes: jest.fn(),
  crearParticipante: jest.fn(),
  obtenerParticipantePorId: jest.fn(),
  actualizarParticipante: jest.fn(),
  eliminarParticipante: jest.fn(),
}));

const request = require("supertest");
const app = require("../src/app");
const Participante = require("../src/models/participanteModel");

describe("Pruebas de rutas de participantes", () => {
  test("debe obtener la lista de participantes correctamente", async () => {
    const participantesFicticios = [
      {
        id: 1,
        nombres: "Juan",
        apellidos: "Pérez",
        correo: "juan@gmail.com",
      },
    ];

    Participante.obtenerParticipantes.mockResolvedValue(participantesFicticios);

    const respuesta = await request(app).get("/api/participantes");

    expect(respuesta.statusCode).toBe(200);
    expect(respuesta.body.datos).toEqual(participantesFicticios);
    expect(Participante.obtenerParticipantes).toHaveBeenCalled();
  });
});
