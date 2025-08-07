const User = require('../models/User.js');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

exports.protect = async (req, res, next) => {
  let token;

  // Verifica se há o header "Authorization" e se começa com "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extrai o token
      token = req.headers.authorization.split(' ')[1];

      // Decodifica o token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Busca o usuário no banco e ignora a senha
      req.user = await User.findById(decoded.id).select('-password');

      next(); // deixa seguir pras rotas
    } catch (err) {
      res.status(401).json({ message: 'Token inválido ou expirado' });
    }
  } else {
    res.status(401).json({ message: 'Não autorizado, token ausente' });
  }
};