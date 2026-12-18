# UpTask — Frontend

Aplicación web de **UpTask**, un administrador de proyectos colaborativo construido con React y TypeScript. Consume la [API REST de UpTask](https://github.com/omarnoyolam12/backend-uptask) y ofrece una interfaz moderna y minimalista con tableros de tareas arrastrables.

## Vista general

La app permite registrarse, crear proyectos, invitar colaboradores y mover tareas entre columnas de estado con drag and drop. Cada tarea tiene un hilo de notas donde el equipo puede comentar, y la sesión se renueva sola en segundo plano.

## Funcionalidades

- **Registro y confirmación de cuenta**: ingreso del código de 6 dígitos recibido por email, con opción de reenviarlo
- **Sesión persistente**: renovación automática del access token sin que el usuario lo note
- **Dashboard de proyectos**: lista de proyectos donde el usuario es manager o colaborador
- **Tablero Kanban**: columnas por estado (Pendiente, En espera, En progreso, En revisión, Completado) con drag and drop para cambiar el estado de una tarea
- **Gestión de tareas**: creación, edición y eliminación (solo el manager) y filtrado por estado
- **Notas por tarea**: hilo de comentarios con el autor y su foto; cada quien edita o borra solo las suyas
- **Colaboradores**: búsqueda por email o username exacto y alta o baja desde el proyecto
- **Perfil**: edición de datos, cambio de contraseña y subida de foto de perfil
- **UI según el rol**: las acciones exclusivas del manager se ocultan para los colaboradores
- **Formularios validados**: mensajes de error en tiempo real antes de enviar al backend

## Stack tecnológico

| Capa                | Tecnología            |
| ------------------- | --------------------- |
| Framework           | React                 |
| Lenguaje            | TypeScript            |
| Build tool          | Vite                  |
| Estilos             | Tailwind CSS          |
| Componentes de UI   | shadcn/ui             |
| Fetching y caché    | TanStack Query        |
| Estado global       | Zustand               |
| Formularios         | React Hook Form + Zod |
| Drag and drop       | dnd-kit               |
| Cliente HTTP        | Axios                 |
| Diseño de pantallas | Stitch (Google)       |
| Gestor de paquetes  | pnpm                  |

## Arquitectura

El proyecto sigue una **arquitectura modular por features**: cada dominio de la app agrupa sus propias páginas, componentes, acciones y hooks, y solo comparte lo genérico.

```
src/
├── api/                  # Instancia de Axios con interceptores (token, refresh y ApiError)
├── app/                  # App.tsx y Router.tsx (rutas públicas y protegidas)
├── components/
│   ├── shared/           # Componentes compartidos globales (p. ej. SpinnerFullPage)
│   └── ui/               # Componentes base de shadcn/ui
├── hooks/                # Hooks globales reutilizables
├── interfaces/           # Tipos compartidos (estados de tarea, resumen de usuario)
├── lib/                  # Utilidades (cn, configuración de QueryClient)
├── modules/              # Módulos por dominio/feature
│   ├── auth/             # actions, components, hooks, interfaces, layouts, pages, routes, schemas, store
│   ├── projects/         # actions, components, hooks, interfaces, layouts, pages, query-keys, schemas, utils
│   ├── task/             # Tablero Kanban, columnas y tarjetas con dnd-kit (actions, components, hooks, pages, query-keys, schemas, utils)
│   ├── notes/            # Hilo de notas por tarea (actions, components, hooks, interfaces, query-keys, schemas, utils)
│   └── user/             # Perfil, contraseña y avatar (actions, components, hooks, interfaces, page, query-keys, schemas, utils)
├── shared/               # Utilidades, componentes e interfaces compartidas (AppBreadcrumb, ApiResponse, getErrorMessage)
└── test/                 # Configuración de pruebas (Vitest)
```

**Flujo de datos:** API → Axios (interceptor) → Action → Hook de TanStack Query → Componente

## API consumida

| Módulo    | Ruta base                                      | Uso en la app                                        |
| --------- | ---------------------------------------------- | ---------------------------------------------------- |
| Auth      | `/api/auth`                                    | Registro, confirmación, login, refresh y logout      |
| Usuarios  | `/api/users`                                   | Perfil, contraseña, foto y búsqueda de colaboradores |
| Proyectos | `/api/projects`                                | Dashboard, detalle y colaboradores                   |
| Tareas    | `/api/projects/:projectId/tasks`               | Tablero Kanban y detalle de tarea                    |
| Notas     | `/api/projects/:projectId/tasks/:taskId/notes` | Hilo de comentarios de cada tarea                    |

Las respuestas exitosas llegan con el envoltorio `{ success, status, message, data }`; las actions devuelven solo `data` para que los componentes no conozcan esa estructura.

## Cómo ejecutarlo

```bash
# Instalar dependencias
pnpm install

# Crear el archivo .env en la raíz con la URL de la API (ver sección siguiente)
echo "VITE_API_URL=http://localhost:3000/api" > .env

# Iniciar el servidor de desarrollo
pnpm dev
```

El backend debe estar corriendo y tener `FRONTEND_URL` apuntando al origen de esta app para que CORS acepte las cookies.

## Variables de entorno

```env
VITE_API_URL=http://localhost:3000/api
```

## Decisiones técnicas destacadas

**Interceptor de refresh serializado**: ante un 401, Axios llama a `/auth/refresh` una sola vez y reintenta la petición original. Si llegan varios 401 al mismo tiempo, solo una renovación queda en vuelo y las demás esperan su resultado, ya que el refresh token rota en cada uso. Si la renovación falla, se cierra la sesión.

**Access token en memoria, refresh token en cookie**: el access token vive en Zustand y nunca en `localStorage`; el refresh token lo maneja el navegador en una cookie `httpOnly` (`withCredentials: true`). Ningún script puede leer el token de larga duración.

**Query keys jerárquicas**: las claves siguen la forma de las rutas (`['projects', projectId, 'tasks', taskId, 'notes']`). Al eliminar un proyecto basta con invalidar `['projects']` y remover lo que cuelga de su ID.

**Actualización optimista en el tablero**: al soltar una tarjeta en otra columna, la caché de TanStack Query se actualiza antes de que responda el backend, y se revierte si la petición falla. El drag and drop se siente instantáneo.

**Separación entre servidor y cliente**: TanStack Query maneja el estado que viene de la API y Zustand solo guarda la sesión. Así no se duplican datos del servidor en un store global.

**Validación con Zod en los formularios**: las reglas (username de 3 a 20 caracteres, contraseña mínima de 8, código de 6 dígitos) replican las del backend para dar feedback inmediato sin una petición de por medio.
