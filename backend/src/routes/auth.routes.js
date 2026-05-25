const express = require("express");
const { login, getProfile } = require("../controllers/auth.controller");

const authRouter = express.Router();

authRouter.post("/login", login);
authRouter.get("/profile", getProfile);

module.exports = {
  authRouter,
};
