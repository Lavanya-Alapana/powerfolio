const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const auth = require('../middleware/auth');
const projectController = require('../controllers/projectController');


router.get('/', projectController.getAll);


router.get('/my-projects', auth, projectController.getMyProjects);

router.get('/:id', projectController.getById);

router.post(
  '/',
  [
    auth,
    [
      check('title', 'Title is required').not().isEmpty(),
      check('description', 'Description is required').not().isEmpty(),
      check('category', 'Category is required').not().isEmpty()
    ]
  ],
  projectController.create
);

router.put('/:id', auth, projectController.update);


router.delete('/:id', auth, projectController.remove);

module.exports = router;
