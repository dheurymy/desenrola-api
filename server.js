require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const User = require('./models/User');
const Project = require('./models/Project');
const Task = require('./models/Task');

const userRoutes = require('./routes/UserRoutes');
const projectRoutes = require('./routes/ProjectRoutes');
const taskRoutes = require('./routes/TaskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// CORS
app.use(cors({
  origin: '*',
  methods: ['GET','POST','PUT','DELETE'],
  allowedHeaders: ['Content-Type','Authorization']
}));

app.use(express.json());

// Rotas
app.get('/', (req, res) => {
  res.send('🗺️ API do Desenrola funcionando a todo vapor!');
});

app.use('/api/usuarios', userRoutes);
app.use('/api/projetos', projectRoutes);
app.use('/api/tarefas', taskRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint não encontrado' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

// Conexão e inicialização
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Conectado ao MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Erro ao conectar ao MongoDB:', err.message);
  });