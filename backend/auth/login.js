// Formulario y controlador de inicio de sesion (demo)
function login(req, res) {
  // valida credenciales del usuario
  if (!req.body || !req.body.username) {
    return res.status(400).json({ ok: false, error: "usuario requerido" });
  }
  res.status(200).json({ ok: true });
}
module.exports = { login };
