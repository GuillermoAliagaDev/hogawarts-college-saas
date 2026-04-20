export class Lista<T> {
  private elementos: T[] = [];

  constructor(elementos: T[] = []) {
    this.elementos = elementos;
  }

  agregar(elemento: T): void {
    this.elementos.push(elemento);
  }

  obtenerTodos(): T[] {
    return [...this.elementos];
  }

  buscar(predicado: (elemento: T) => boolean): T[] {
    return this.elementos.filter(predicado);
  }

  obtenerPorId(id: number): T | undefined {
    return this.elementos.find((elemento) => {
      const item = elemento as { id?: number };
      return item.id === id;
    });
  }

  get longitud(): number {
    return this.elementos.length;
  }
}