export class Vertice {
  constructor(id) {
    this.id = id;
    this.entradas = [];
    this.salidas = [];
  }

  addEntrada(entrada) {
    this.entradas.push(entrada);
  }

  addSalida(salida) {
    this.salidas.push(salida);
  }

  getDegree() {
    return `${this.id}=${this.entradas.length + this.salidas.length}`;
  }
}
