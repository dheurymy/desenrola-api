const Project = require('../models/Project.js');

exports.createProject = async (req, res) => {
  try {
    const { name, description, deadline } = req.body;

    const project = new Project({
      name,
      description,
      deadline,
      user: req.user._id,
    });

    const saved = await project.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao criar projeto', error: err.message });
  }
};

exports.getUserProjects = async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user._id });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao listar projetos', error: err.message });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project || project.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Projeto não encontrado ou acesso negado' });
    }

    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao buscar projeto', error: err.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project || project.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Projeto não encontrado ou acesso negado' });
    }

    const { name, description, deadline } = req.body;

    project.name = name ?? project.name;
    project.description = description ?? project.description;
    project.deadline = deadline ?? project.deadline;

    const updated = await project.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao atualizar projeto', error: err.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project || project.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Projeto não encontrado ou acesso negado' });
    }

    await project.deleteOne();
    res.json({ message: 'Projeto deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao deletar projeto', error: err.message });
  }
};