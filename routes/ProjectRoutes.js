const express = require('express');
const router = express.Router();
const {
  createProject,
  getUserProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require('../controllers/ProjectController');
const { protect } = require('../middleware/authMiddleware');


router
  .route('/')
  .post(protect, createProject)
  .get(protect, getUserProjects);

router
  .route('/:id')
  .get(protect, getProjectById)
  .put(protect, updateProject)
  .delete(protect, deleteProject);

module.exports = router;