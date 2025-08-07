const express = require('express');
const router = express.Router();
const {
  createTask,
  getProjectTasks,
  getAllUserTasks,
  getFreeTasks,
  updateTask,
  deleteTask,
} = require('../controllers/TaskController.js');
const { protect } = require('../middleware/authMiddleware.js'); 


// Criar uma nova tarefa (com ou sem projeto)
router.route('/')
  .post(protect, createTask);

// Listar todas as tarefas do usuário
router.route('/usuario')
  .get(protect, getAllUserTasks);

// Listar tarefas vinculadas a um projeto específico
router.route('/projeto/:projectId')
  .get(protect, getProjectTasks);

// Listar tarefas sem projeto (livres)
router.route('/livres')
  .get(protect, getFreeTasks);

// Atualizar ou deletar uma tarefa específica
router.route('/:id')
  .put(protect, updateTask)
  .delete(protect, deleteTask);


module.exports = router;