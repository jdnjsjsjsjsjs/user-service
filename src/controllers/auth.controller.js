const bcrypt = require("bcryptjs");

const User = require("../models/User");

const { generateToken } = require("../services/token.service");

class AuthController {
  async register(req, res) {
    try {
      const {
        fullName,
        birthDate,
        email,
        password,
      } = req.body;

      const candidate = await User.findOne({ email });

      if (candidate) {
        return res.status(400).json({
          message: "User already exists",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        fullName,
        birthDate,
        email,
        password: hashedPassword,
      });

      const token = generateToken(user);

      return res.status(201).json({
        token,
        user,
      });
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(400).json({
          message: "User not found",
        });
      }

      if (!user.isActive) {
        return res.status(403).json({
          message: "User blocked",
        });
      }

      const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
      );

      if (!isPasswordCorrect) {
        return res.status(400).json({
          message: "Invalid password",
        });
      }

      const token = generateToken(user);

      return res.json({
        token,
      });
    } catch (error) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }
}

module.exports = new AuthController();