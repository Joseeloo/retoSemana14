const fs = require('fs').promises;
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const cli = yargs(hideBin(process.argv));
const archivoTareas = './tareas-cli/tareas.json';
// Leer tareas
async function leerTareas() {
  try {
    const datos = await fs.readFile(archivoTareas, 'utf-8');
    return JSON.parse(datos);
  } catch (error) {
    return [];
  }
}
// Guardar tareas
async function guardarTareas(tareas) {
  await fs.writeFile(archivoTareas, JSON.stringify(tareas, null, 2));
}
// Agregar tarea
cli.command({
  command: 'agregar',
  describe: 'Agrega una nueva tarea',
  builder: {
    descripcion: {
      describe: 'Descripción de la tarea',
      demandOption: true,
      type: 'string'
    }
  },
  handler: async argv => {
    const tareas = await leerTareas();
    tareas.push({ descripcion: argv.descripcion });
    await guardarTareas(tareas);
    console.log('Tarea agregada:', argv.descripcion);
  }
});
//Eliminar tarea
cli.command({
  command: 'eliminar',
  describe: 'Elimina una tarea por índice',
  builder: {
    indice: {
      describe: 'Índice de la tarea a eliminar',
      demandOption: true,
      type: 'number'
    }
  },
  handler: async argv => {
    const tareas = await leerTareas();
    if (argv.indice < 0 || argv.indice >= tareas.length) {
      console.log('Índice inválido');
      return;
    }
    const eliminada = tareas.splice(argv.indice, 1);
    await guardarTareas(tareas);
    console.log('Tarea eliminada:', eliminada[0].descripcion);
  }
});
//Listar tareas
cli.command({
  command: 'listar',
  describe: 'Muestra todas las tareas',
  handler: async () => {
    const tareas = await leerTareas();
    if (tareas.length === 0) {
      console.log('No hay tareas pendientes.');
    } else {
      console.log('Tareas pendientes:');
      tareas.forEach((t, i) => {
        console.log(`${i}. ${t.descripcion}`);
      });
    }
  }
});
cli.parse();