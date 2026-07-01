// Generacion y verificacion de tokens JWT (demo)
function generateToken(user) {
  return "demo-token-for-" + user.id;
}
module.exports = { generateToken };
