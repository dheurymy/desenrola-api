const User = require('../models/User.js');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');


dotenv.config();

// 🔐 Função para gerar token JWT
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

//
// 📌 Registrar novo usuário
//
exports.registerUser = async (req, res) => {
  const { name, email, password, photo } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email já cadastrado' });

    const newUser = await User.create({ name, email, password, photo });

    res.status(201).json({
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      photo: newUser.photo,
      token: generateToken(newUser._id),
    });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao registrar', error: err.message });
  }
};

//
// 🔑 Login de usuário
//
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Usuário não encontrado' });

    const isValid = await user.comparePassword(password);
    if (!isValid) return res.status(401).json({ message: 'Senha incorreta' });

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      photo: user.photo,
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: 'Erro no login', error: err.message });
  }
};

//
// 👤 Buscar perfil do usuário autenticado
//
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao buscar perfil', error: err.message });
  }
};

//
// 🔄 Atualizar dados do usuário
//
exports.updateUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

    user.name = name || user.name;
    user.email = email || user.email;
    if (password) {
      user.password = password; // criptografada pelo pre-save do modelo
    }

    const updatedUser = await user.save();

    res.json({
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      photo: updatedUser.photo,
    });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao atualizar usuário', error: err.message });
  }
};

//
// 🖼️ Atualizar foto do perfil
//
exports.updatePhoto = async (req, res) => {
  const { photo } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

    user.photo = photo;
    await user.save();

    res.json({ message: 'Foto atualizada com sucesso', photo: user.photo });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao atualizar foto', error: err.message });
  }
};

//
// 🗑️ Deletar conta do usuário
//
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.user.id);
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

    res.json({ message: 'Conta deletada com sucesso' });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao deletar usuário', error: err.message });
  }
};