import { describe, it, expect, vi } from "vitest";
import axios from "axios";
import { obtenerEventos } from "../services/eventoService";

vi.mock("axios", () => ({
  default: {
    get: vi.fn(),
  },
}));

describe("Servicio de eventos", () => {
  it("debe obtener los eventos desde la API", async () => {
    const eventosFicticios = [
      {
        id: 1,
        nombre: "Congreso de Tecnología 2026",
      },
    ];

    axios.get.mockResolvedValue({
      data: {
        datos: eventosFicticios,
      },
    });

    const resultado = await obtenerEventos();

    expect(resultado).toEqual(eventosFicticios);
    expect(axios.get).toHaveBeenCalledWith("http://localhost:3000/api/eventos");
  });
});
