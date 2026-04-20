import { Usuario, UsuarioExterno } from '../types/Usuario';
export declare class UsuarioTransformer {
    static transformar(externo: UsuarioExterno): Usuario;
    static transformarLista(externos: UsuarioExterno[]): Usuario[];
}
