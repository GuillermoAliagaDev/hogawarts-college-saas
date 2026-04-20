import { Usuario, UsuarioExterno } from '../types/Usuario';

export class UsuarioTransformer {
  static transformar(externo: UsuarioExterno): Usuario {
    return {
      id: externo.id,
      name: externo.name,
    };
  }

  static transformarLista(externos: UsuarioExterno[]): Usuario[] {
    return externos.map(this.transformar);
  }
}