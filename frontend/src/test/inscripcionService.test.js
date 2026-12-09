import { describe, it, expect, vi } from "vitest";
import axios from "axios";
import { obtenerInscripciones } from "../services/inscripcionService";

vi.mock("axios", () => ({
  default: {
    get: vi.fn(),
  },
}));

describe("Servicio de inscripciones", () => {
  it("debe obtener las inscripciones desde la API", async () => {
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

    axios.get.mockResolvedValue({
      data: {
        datos: inscripcionesFicticias,
      },
    });

    const resultado = await obtenerInscripciones();

    expect(resultado).toEqual(inscripcionesFicticias);
    expect(axios.get).toHaveBeenCalledWith(
      "http://localhost:3000/api/inscripciones",
    );
  });
});
