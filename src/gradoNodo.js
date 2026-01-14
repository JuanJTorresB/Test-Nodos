import { Node, Flow } from "pocketflow";
import { Vertice } from "./Vertice.js";

export function buildGraphFlow() {
  return {
    async run(shared) {

      // ---------- PREPARE ----------
      const grafoStr = shared.grafo;
      if (typeof grafoStr !== "string") {
        throw new Error("grafo must be a string");
      }

      const vertices = [];

      function addEntradaForId(id, desde) {
        for (const vertice of vertices) {
          if (vertice.id === id) {
            vertice.addEntrada(desde);
          }
        }
      }

      // ---------- EXECUTE ----------
      const verticesSalidas = grafoStr.split(";");

      for (const verticeSalida of verticesSalidas) {
        const [vertice, salidas] = verticeSalida.split(":");

        const verticeObj = new Vertice(vertice);

        for (const salida of salidas) {
          verticeObj.addSalida(salida);
        }

        vertices.push(verticeObj);
      }

      for (const vertice of vertices) {
        for (const salida of vertice.salidas) {
          addEntradaForId(salida, vertice.id);
        }
      }

      // ---------- PRESENT ----------
      shared.result = vertices.map(v => v.getDegree()).join(", ");
    }
  };
}