import { describe, it, expect, vi } from "vitest";
import axios from "axios";
import { obtenerParticipantes } from "../services/participanteService";

vi.mock("axios", () => ({
  default: {
    get: vi.fn(),
  },
}));

describe("Servicio de participantes", () => {
  it("debe obtener los participantes desde la API", async () => {
    const participantesFicticios = [
      {
        id: 1,
        nombres: "Juan",
        apellidos: "Pérez",
        correo: "juan@gmail.com",
      },
    ];

    axios.get.mockResolvedValue({
      data: {
        datos: participantesFicticios,
      },
    });

    const resultado = await obtenerParticipantes();

    expect(resultado).toEqual(participantesFicticios);
    expect(axios.get).toHaveBeenCalledWith(
      "http://localhost:3000/api/participantes",
    );
  });
});
