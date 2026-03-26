const UserModel = require('../models/userModel');
const { StatusCodes } = require('http-status-codes');
const { successResponse, errorResponse } = require('../utils/response');

class UserController {
  async getUsers(req, res, next) {
    try {
      const { search = '', sort = 'id', order = 'asc', page = 1, limit = 10 } = req.query;
      const offset = (page - 1) * limit;

      const users = await UserModel.findAll({
        search,
        sortBy: sort,
        order,
        limit,
        offset
      });
      const totalCount = await UserModel.count({ search });

      return successResponse(res, StatusCodes.OK, 'Users retrieved successfully', {
        users,
        meta: {
          total: totalCount,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(totalCount / limit)
        }
      });
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req, res, next) {
    try {
      const { id } = req.params;
      const user = await UserModel.findById(id);

      if (!user) {
        return errorResponse(res, StatusCodes.NOT_FOUND, `User with ID ${id} not found`);
      }

      return successResponse(res, StatusCodes.OK, 'User retrieved successfully', user);
    } catch (error) {
      next(error);
    }
  }

  async createUser(req, res, next) {
    try {
      const { name, email } = req.body;
      
      // Check if user with given email already exists
      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return errorResponse(res, StatusCodes.CONFLICT, 'Email is already in use');
      }

      const user = await UserModel.create({ name, email });
      return successResponse(res, StatusCodes.CREATED, 'User created successfully', user);
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req, res, next) {
    try {
      const { id } = req.params;
      const { name, email } = req.body;

      const existingUser = await UserModel.findById(id);
      if (!existingUser) {
        return errorResponse(res, StatusCodes.NOT_FOUND, `User with ID ${id} not found`);
      }

      // Check for email collision
      if (email && email !== existingUser.email) {
        const emailOwner = await UserModel.findByEmail(email);
        if (emailOwner) {
          return errorResponse(res, StatusCodes.CONFLICT, 'Email is already in use by another user');
        }
      }

      const updatedUser = await UserModel.update(id, { name, email });
      return successResponse(res, StatusCodes.OK, 'User updated successfully', updatedUser);
    } catch (error) {
      next(error);
    }
  }

  async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      const existingUser = await UserModel.findById(id);
      if (!existingUser) {
        return errorResponse(res, StatusCodes.NOT_FOUND, `User with ID ${id} not found`);
      }

      await UserModel.delete(id);
      return successResponse(res, StatusCodes.OK, 'User deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();
