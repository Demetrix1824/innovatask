# InnovaTask

Plataforma web de gestión de tareas y proyectos para pequeñas y medianas empresas,
desarrollada por InnovaTech Soluciones.

## Estructura del proyecto
- `backend/` API REST (autenticación, tareas, tableros)
- `frontend/` Interfaz de usuario
- `docs/` Documentación técnica
- `.github/` Plantillas de Issues/PR y workflows de CI

## Flujo de trabajo (Gitflow)
- `main`: código en producción, siempre estable. Cada commit representa una versión etiquetada (`vX.Y.Z`).
- `develop`: rama de integración de las funcionalidades ya completadas.
- `feature/*`: una rama por funcionalidad, creada desde `develop`.
- `release/*`: estabilización de una versión antes de pasar a `main`.
- `hotfix/*`: corrección urgente sobre `main`.

Ver `docs/flujo-de-trabajo.md` para el detalle completo.

## Cómo contribuir
Ver `CONTRIBUTING.md`.
