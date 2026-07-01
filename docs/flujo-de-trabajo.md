# Flujo de trabajo de control de versiones (Gitflow)

- main: produccion, siempre estable, cada merge se etiqueta como version (vX.Y.Z)
- develop: integracion de funcionalidades terminadas
- feature/*: una rama por funcionalidad, se crea y se fusiona sobre develop
- release/*: estabiliza una version antes de pasar a main
- hotfix/*: corrige errores urgentes en produccion, parte de main y se fusiona en main y develop

Convencion de commits: Conventional Commits (feat, fix, docs, refactor, test, chore).
