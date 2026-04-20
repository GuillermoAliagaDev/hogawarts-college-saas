import { ApiService } from './services/ApiService';
import { Usuario, UsuarioExterno } from './types/Usuario';
import { UsuarioTransformer } from './transformers/UsuarioTransformer';
import { Lista } from './models/Lista';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

async function main(): Promise<void> {
  console.log('=== Hogwarts - Sistema de Gestión de Usuarios ===\n');

  const servicio = new ApiService<UsuarioExterno>(API_URL);

  console.log('1. Consumiendo API externa...');
  const datosExternos = await servicio.get();
  console.log(`   Usuarios obtenidos: ${datosExternos.length}\n`);

  console.log('2. Transformando datos...');
  const usuarios = UsuarioTransformer.transformarLista(datosExternos);
  console.log(`   Transformaciones completadas: ${usuarios.length}\n`);

  console.log('3. Almacenando en lista genérica...');
  const listaUsuarios = new Lista<Usuario>();
  usuarios.forEach((usuario) => listaUsuarios.agregar(usuario));
  console.log(`   Total en lista: ${listaUsuarios.longitud}\n`);

  console.log('4. Mostrando usuarios:');
  const todos = listaUsuarios.obtenerTodos();
  todos.forEach((usuario) => {
    console.log(`   ID: ${usuario.id} - Name: ${usuario.name}`);
  });

  console.log('\n=== Ejecución exitosa ===');
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Error desconocido';
  console.error('Error:', message);
});