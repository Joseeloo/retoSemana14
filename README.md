# Aplicación CLI de Tareas Pendientes – Asincronismo en Node.js
Este reto semanal consiste en desarrollar una aplicación de línea de comandos que permita al usuario agregar, listar y eliminar tareas de forma asincrónica. El objetivo es aplicar asincronismo en Node.js, manipulación de archivos con fs.promises y uso de comandos personalizados con yargs. Forma parte del Bootcamp de Desarrollo Web Fullstack.

# Reto Semana 14
Implementar una aplicación que cumpla con las siguientes reglas:
- Permitir agregar tareas desde la terminal.
- Permitir eliminar tareas por índice.
- Mostrar todas las tareas pendientes.
- Guardar las tareas en un archivo .json usando operaciones asincrónicas.
- Utilizar yargs para definir comandos CLI personalizados.
- Evitar bloqueo del hilo principal durante operaciones de lectura/escritura.
- Mostrar mensajes claros de confirmación o error.
- Permitir reiniciar el flujo de tareas desde cero.

# Tecnologías y funciones utilizadas
- Node.js
- JavaScript
- Módulo fs.promises para lectura/escritura asincrónica
- Librería yargs para comandos CLI
- Funciones clave: readFile(), writeFile(), yargs.command(), async/await

# Estructura del Proyecto
```
retoSemana14/
├── tareas-cli/
│   ├── app.js           ← Lógica principal de la aplicación
│   ├── tareas.json      ← Archivo de persistencia de tareas
├── package.json         ← Configuración del proyecto Node.js
├── package-lock.json    ← Detalle de dependencias instaladas
```
# Cómo usar
1. Abre una terminal en la carpeta retoSemana14.
2. Ejecuta los siguientes comandos según la acción deseada:

### Agregar tarea
```
node tareas-cli/app.js agregar --descripcion="Reunion POD"
```
### Eliminar tarea por índice
```
node tareas-cli/app.js eliminar --indice=0
```
### Listar tareas
```
node tareas-cli/app.js listar
```

# Resultados

### Agregar tarea
<img width="1552" height="267" alt="image" src="https://github.com/user-attachments/assets/03c866e3-b8e6-46bc-84d4-3a6ac91aad7c" />
<img width="1552" height="330" alt="image" src="https://github.com/user-attachments/assets/3e8a3fc3-78c8-49d0-9e08-7623059cacb1" />

### Eliminar tarea por índice
<img width="1556" height="138" alt="image" src="https://github.com/user-attachments/assets/e99e6810-447b-4c83-a931-e61fdde0b2af" />
<img width="1554" height="274" alt="image" src="https://github.com/user-attachments/assets/0e6077e8-673e-48ed-a1e6-ff58244e8a54" />

### Listar tareas
<img width="1552" height="136" alt="image" src="https://github.com/user-attachments/assets/ad4f0c86-f887-472d-9b8a-1e3243ecce56" />






