import { buildGraphFlow } from "../src/gradoNodo.js";

describe("GraphFlow (PocketFlow)", () => {

  test("Grafo básico", async () => {
    const flow = buildGraphFlow();
    const shared = { grafo: "A:BCD;B:;C:D;D:BC" };

    await flow.run(shared);

    expect(shared.result).toBe("A=3, B=2, C=3, D=4");
  });

  test("Grafo con ciclo", async () => {
    const flow = buildGraphFlow();
    const shared = { grafo: "A:B;B:C;C:A" };

    await flow.run(shared);

    expect(shared.result).toBe("A=2, B=2, C=2");
  });

  test("Grafo lineal", async () => {
    const flow = buildGraphFlow();
    const shared = { grafo: "A:B;B:C;C:D;D:" };

    await flow.run(shared);

    expect(shared.result).toBe("A=1, B=2, C=2, D=1");
  });

  test("Nodo aislado", async () => {
    const flow = buildGraphFlow();
    const shared = { grafo: "A:;B:A;C:" };

    await flow.run(shared);

    expect(shared.result).toBe("A=1, B=1, C=0");
  });

  test("Un solo nodo", async () => {
    const flow = buildGraphFlow();
    const shared = { grafo: "A:" };

    await flow.run(shared);

    expect(shared.result).toBe("A=0");
  });

  test("Auto referencia", async () => {
    const flow = buildGraphFlow();
    const shared = { grafo: "A:A;B:A" };

    await flow.run(shared);

    expect(shared.result).toBe("A=3, B=1");
  });

  test("Entrada inválida (no string)", async () => {
    const flow = buildGraphFlow();
    const shared = { grafo: 123 };

    await expect(flow.run(shared))
      .rejects
      .toThrow("grafo must be a string");
  });

});
