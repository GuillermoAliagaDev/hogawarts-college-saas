"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioTransformer = void 0;
class UsuarioTransformer {
    static transformar(externo) {
        return {
            id: externo.id,
            name: externo.name,
        };
    }
    static transformarLista(externos) {
        return externos.map(this.transformar);
    }
}
exports.UsuarioTransformer = UsuarioTransformer;
