process.env.DB_NAME = "eventos_uc_test";

const { db } = require("../src/config/db");
const Evento = require("../src/models/eventoModel");

describe("Integración CRUD de eventos con MySQL", () => {
  let eventoId;

  afterAll(async () => {
    await db.end();
  });

  test("debe registrar un evento en MySQL", async () => {
    const nuevoEvento = {
      nombre: "Congreso de Tecnología de Prueba",
      descripcion: "Evento para pruebas de integración",
      fecha: "2027-06-15",
      lugar: "Universidad Continental",
      capacidad: 50,
    };

    eventoId = await Evento.crearEvento(nuevoEvento);

    expect(eventoId).toBeGreaterThan(0);
  });

  test("debe consultar el evento registrado", async () => {
    const evento = await Evento.obtenerEventoPorId(eventoId);

    expect(evento).toBeDefined();
    expect(evento.nombre).toBe("Congreso de Tecnología de Prueba");
  });

  test("debe actualizar el evento registrado", async () => {
    const filasActualizadas = await Evento.actualizarEvento(eventoId, {
      nombre: "Congreso de Tecnología Actualizado",
      descripcion: "Descripción actualizada",
      fecha: "2027-06-20",
      lugar: "Campus Universidad Continental",
      capacidad: 80,
    });

    expect(filasActualizadas).toBe(1);
  });

  test("debe eliminar el evento registrado", async () => {
    const filasEliminadas = await Evento.eliminarEvento(eventoId);

    expect(filasEliminadas).toBe(1);
  });
});
