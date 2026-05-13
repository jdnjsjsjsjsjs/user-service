const express = require("express");

const router = express.Router();

const userController = require("../controllers/user.controller");

const authMiddleware = require("../middleware/auth.middleware");

const roleMiddleware = require("../middleware/role.middleware");

router.get(
  "/",
  authMiddleware,
  roleMiddleware(["admin"]),
  userController.getAll
);

router.get(
  "/:id",
  authMiddleware,
  userController.getById
);

router.patch(
  "/:id/block",
  authMiddleware,
  userController.blockUser
);

module.exports = router;