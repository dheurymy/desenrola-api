const Task= require('../models/Task.js');

exports.createTask = async (req, res) => {
  try {
    const { title, project } = req.body;

    const task = new Task({
      title,
      project: project ?? null, // 👈 Pode ser nulo
      user: req.user._id,
    });

    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao criar tarefa', error: err.message });
  }
};

exports.getProjectTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      project: req.params.projectId,
      user: req.user._id,
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao listar tarefas do projeto', error: err.message });
  }
};

exports.getFreeTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      project: null,
      user: req.user._id,
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao listar tarefas livres', error: err.message });
  }
};

exports.getAllUserTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao buscar tarefas do usuário', error: err.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task || task.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Tarefa não encontrada ou acesso negado' });
    }

    const { title, completed, project } = req.body;

    task.title = title ?? task.title;
    task.completed = completed ?? task.completed;
    task.project = project ?? task.project;

    const updated = await task.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao atualizar tarefa', error: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task || task.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Tarefa não encontrada ou acesso negado' });
    }

    await task.deleteOne();
    res.json({ message: 'Tarefa deletada com sucesso' });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao deletar tarefa', error: err.message });
  }
};