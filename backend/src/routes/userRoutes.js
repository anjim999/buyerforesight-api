const express = require('express');
const router = express.Router();

const UserController = require('../controllers/userController');
const validateRequest = require('../middlewares/validateRequest');
const {
  createUserSchema,
  updateUserSchema,
  getUserSchema,
  deleteUserSchema,
  listUsersSchema
} = require('../validators/userValidator');

// GET /users (List with filters/pagination)
router.get('/', validateRequest(listUsersSchema), UserController.getUsers);

// GET /users/:id (Retrieve user detail)
router.get('/:id', validateRequest(getUserSchema), UserController.getUserById);

// POST /users (Create a single user)
router.post('/', validateRequest(createUserSchema), UserController.createUser);

// PUT /users/:id (Update single user)
router.put('/:id', validateRequest(updateUserSchema), UserController.updateUser);

// DELETE /users/:id (Delete single user)
router.delete('/:id', validateRequest(deleteUserSchema), UserController.deleteUser);

module.exports = router;
