const express = require('express');
const router = express.Router();
const {
  registroUsuario,
  loginUsuario,
  listarUsuarios,
  listarUsuarioId,
  actualizarUsuario,
  eliminarUsuario,
} = require("../controllers/auth.controller");

router.post('/registro', registroUsuario);
router.post('/login', loginUsuario);

router.get("/usuarios", listarUsuarios);
router.get("/usuario/:id", listarUsuarioId);
router.put("/usuario/:id", actualizarUsuario);
router.delete("/usuario/:id", eliminarUsuario);

module.exports = router;