# Guía de contribución

1. Crea tu rama desde `develop`: `git checkout -b feature/nombre-corto develop`
2. Usa mensajes de commit con Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`
3. Antes de abrir el Pull Request, sincroniza tu rama: `git pull origin develop --rebase`
4. Abre un Pull Request hacia `develop` usando la plantilla de PR.
5. Se requiere al menos 1 aprobación y que pasen los checks de CI antes de fusionar.
6. Usa "Squash and merge" para mantener el historial limpio.
