import express from "express";
import jwt, { decode } from "jsonwebtoken";
import {
  createTodoController,
  deleteTodoController,
  getTodoController,
  loginController,
  registerController,
  updateTodoController,
} from "../controller/controller.js";
const router = express.Router();
//register api
router.post("/register", registerController);
//login api
router.post("/login", loginController);
//middleware'
const authMiddleware = (req, res, next) => {
  if (!req.headers.authorization) {
    return res.json({
      success: false,
      code: 404,
      message: "Token Required !",
      data: "",
      error: true,
    });
  }
  const rowToken = req.headers.authorization.split(" ");
  const token = rowToken[1];
  jwt.verify(token, "jwt_secret", (err, decode) => {
    if (err) {
      return res.json({
        success: false,
        code: 400,
        message: "Invalid or Expired token",
        data: "",
        error: true,
      });
    } else {
      req.user = decode;
      next();
    }
  });
};
//create todo
router.post("/create-todo", authMiddleware, createTodoController);

//get todo
router.get("/get-todo", authMiddleware, getTodoController);
// delete todo
router.delete("/del-todo/:id", authMiddleware, deleteTodoController);
//update todo

router.put("/update-todo/:id", updateTodoController);
export default router;
