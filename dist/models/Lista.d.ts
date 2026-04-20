export declare class Lista<T> {
    private elementos;
    constructor(elementos?: T[]);
    agregar(elemento: T): void;
    obtenerTodos(): T[];
    buscar(predicado: (elemento: T) => boolean): T[];
    obtenerPorId(id: number): T | undefined;
    get longitud(): number;
}
