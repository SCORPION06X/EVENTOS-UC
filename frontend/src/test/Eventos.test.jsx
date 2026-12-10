import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Eventos from "../pages/Eventos";
import { obtenerEventos } from "../services/eventoService";

vi.mock("../services/eventoService", () => ({
  obtenerEventos: vi.fn(),
  registrarEvento: vi.fn(),
  actualizarEvento: vi.fn(),
  eliminarEvento: vi.fn(),
}));

describe("Pantalla de gestión de eventos", () => {
  it("permite buscar eventos por nombre", async () => {
    const usuario = userEvent.setup();

    obtenerEventos.mockResolvedValue([
      {
        id: 1,
        nombre: "Congreso de Tecnología 2026",
        descripcion: "Evento académico",
        fecha: "2026-12-24",
        lugar: "Ayacucho",
        capacidad: 12,
      },
      {
        id: 2,
        nombre: "IA para estudiantes",
        descripcion: "Taller de inteligencia artificial",
        fecha: "2026-12-23",
        lugar: "Ayacucho",
        capacidad: 3,
      },
    ]);

    render(<Eventos />);

    const buscador = await screen.findByPlaceholderText(
      "Buscar evento por nombre...",
    );

    await usuario.type(buscador, "congreso");

    expect(screen.getByText("Congreso de Tecnología 2026")).toBeInTheDocument();

    expect(screen.queryByText("IA para estudiantes")).not.toBeInTheDocument();
  });

  it("muestra un mensaje cuando no encuentra coincidencias", async () => {
    const usuario = userEvent.setup();

    obtenerEventos.mockResolvedValue([
      {
        id: 1,
        nombre: "Congreso de Tecnología 2026",
        descripcion: "Evento académico",
        fecha: "2026-12-24",
        lugar: "Ayacucho",
        capacidad: 12,
      },
    ]);

    render(<Eventos />);

    const buscador = await screen.findByPlaceholderText(
      "Buscar evento por nombre...",
    );

    await usuario.type(buscador, "concierto");

    expect(screen.getByText(/No se encontraron eventos/i)).toBeInTheDocument();
  });
});
