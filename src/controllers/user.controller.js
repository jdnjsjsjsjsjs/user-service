const User = require("../models/User");

class UserController {
  async getById(req, res) {
    try {
      const { id } = req.params;

      const currentUser = req.user;

      if (
        currentUser.role !== "admin" &&
        currentUser.id !== id
      ) {
        return res.status(403).json({
          message: "Forbidden",
        });
      }

      const user = await User.findById(id).select("-password");

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      return res.json(user);
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  async getAll(req, res) {
    try {
      const users = await User.find().select("-password");

      return res.json(users);
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  async blockUser(req, res) {
    try {
      const { id } = req.params;

      const currentUser = req.user;

      if (
        currentUser.role !== "admin" &&
        currentUser.id !== id
      ) {
        return res.status(403).json({
          message: "Forbidden",
        });
      }

      const user = await User.findById(id);

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      user.isActive = false;

      await user.save();

      return res.json({
        message: "User blocked",
      });
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }
}

module.exports = new UserController();