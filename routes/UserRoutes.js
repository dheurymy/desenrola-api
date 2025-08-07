const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getProfile,
  updateUser,
  updatePhoto,
  deleteUser,
}  = require('../controllers/UserController.js');
const {protect}  = require('../middleware/authMiddleware.js'); // middleware que verifica o token



// 🆕 Registrar novo usuário
router.post('/registro', registerUser);

// 🔑 Login do usuário
router.post('/login', loginUser);

// 👤 Buscar perfil do usuário logado
router.get('/perfil', protect, getProfile);

// 🔄 Atualizar dados (nome, email, senha)
router.put('/atualizar', protect, updateUser);

// 🖼️ Alterar foto de perfil
router.put('/foto', protect, updatePhoto);

// 🗑️ Deletar conta
router.delete('/deletar', protect, deleteUser);

module.exports = router;