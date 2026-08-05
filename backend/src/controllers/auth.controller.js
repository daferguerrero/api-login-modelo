const Usuario = require("../models/user");

// CREATE - Registro de usuario
exports.registroUsuario = async (req, res) => {
  const { usuario, contrasena } = req.body;

  try {
    // Verificar si el usuario ya existe
    const existeUsuario = await Usuario.findOne({ usuario });
    if (existeUsuario) {
      return res.status(400).json({ message: "El usuario ya existe" });
    }

    const nuevoUsuario = new Usuario({ usuario, contrasena });
    await nuevoUsuario.save();
    res.status(201).json({ message: "Usuario registrado correctamente" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error en el servidor al registrar usuario" });
  }
};

// READ - Inicio de sesión (Login)
exports.loginUsuario = async (req, res) => {
  const { usuario, contrasena } = req.body;

  try {
    const login = await Usuario.findOne({ usuario, contrasena });
    if (!login) {
      return res
        .status(401)
        .json({ message: "Usuario o contraseña incorrectos" });
    }

    res.json({
      message: "Inicio de sesión exitoso",
      usuario: {
        id: login._id,
        usuario: login.usuario,
      },
    });
  } catch (error) {
    res.status(500).json({ message });
  }
};

// READ - Listar todos los usuarios
exports.listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find({}, { contrasena: 0 }); // Excluir la contraseña
    res.json({ usuarios });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error en el servidor al listar usuarios" });
  }
};

// READ - Listar usuario por ID
exports.listarUsuarioId = async (req, res) => {
  const { id } = req.params;

  try {
    const usuario = await Usuario.findById(id, { contrasena: 0 }); // Excluir la contraseña
    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    res.json({ usuario });
  } catch (error) {
    res.status(500).json({ message: "Error en el servidor al listar usuario" });
  }
};

// UPDATE - Actualizar usuario (opcional, no implementado en este ejemplo)
exports.actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { usuario, contrasena } = req.body;

  try {
    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      id,
      { usuario, contrasena },
      { new: true },
    );

    if (!usuarioActualizado) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    res.json({
      message: "Usuario actualizado correctamente",
      usuario: usuarioActualizado,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error en el servidor al actualizar usuario" });
  }
};

// DELETE - Eliminar usuario (opcional, no implementado en este ejemplo)
exports.eliminarUsuario = async (req, res) => {
  const { id } = req.params;
  try {
    const usuarioEliminado = await Usuario.findByIdAndDelete(id);
    if (!usuarioEliminado) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error en el servidor al eliminar usuario" });
  }
};
