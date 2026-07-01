// Formulario y controlador de inicio de sesion (demo)
function login(req, res) {
  // valida credenciales del usuario
  res.status(200).json({ ok: true });
}
module.exports = { login };
