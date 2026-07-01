// Endpoints CRUD de tareas (demo)
const express_router_demo = {
  list: () => [],
  create: (task) => task,
  update: (id, changes) => changes,
  remove: (id) => true,
};
module.exports = express_router_demo;
