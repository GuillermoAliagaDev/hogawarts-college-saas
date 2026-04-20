"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lista = void 0;
class Lista {
    constructor(elementos = []) {
        this.elementos = [];
        this.elementos = elementos;
    }
    agregar(elemento) {
        this.elementos.push(elemento);
    }
    obtenerTodos() {
        return [...this.elementos];
    }
    buscar(predicado) {
        return this.elementos.filter(predicado);
    }
    obtenerPorId(id) {
        return this.elementos.find((elemento) => {
            const item = elemento;
            return item.id === id;
        });
    }
    get longitud() {
        return this.elementos.length;
    }
}
exports.Lista = Lista;
