import { todoModel, userModel } from "../module/module.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
//register controller
export const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const isExits = await userModel.findOne({ email: email });
    if (isExits) {
      res.json({
        success: false,
        code: 400,
        message: "User already Exists",
        data: isExits,
        error: true,
      });
    } else {
      //hashing process using bcrypt
      const hashPassword = await bcrypt.hash(password, 10);
      //data insert
      const data = new userModel({
        name,
        email,
        password: hashPassword,
      });
      const result = await data.save();
      res.json({
        success: true,
        code: 200,
        message: "User register successfully !",
        data: result,
        error: false,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      code: 500,
      message: "Internal Server error",
      data: [],
      error: true,
    });
  }
};

//login controller

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const isExits = await userModel.findOne({ email });
    if (isExits) {
      //bcrypt compare function use match password
      const isMatch = await bcrypt.compare(password, isExits.password);
      if (isMatch) {
        //token generate using jwt
        const payload = { email: isExits.email };
        const token = jwt.sign(payload, "jwt_secret", { expiresIn: "24h" });
        res.json({
          success: true,
          code: 200,
          message: "User login successfully !",
          data: isExits,
          token: token,
          error: false,
        });
      } else {
        res.json({
          success: false,
          code: 400,
          message: "Invalid password login failed !",
          data: [],
          error: true,
        });
      }
    } else {
      res.json({
        success: false,
        code: 400,
        message: "User Not Found !",
        data: [],
        error: true,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      code: 500,
      message: "Internal Server error",
      data: [],
      error: true,
    });
  }
};

//create todo Controller

export const createTodoController = async (req, res) => {
  try {
    const { name, status } = req.body;
    const isExits = await todoModel.findOne({ name });
    if (isExits) {
      res.json({
        success: false,
        code: 404,
        message: "User already exits",
        data: "",
        error: true,
      });
    } else {
      const data = await new todoModel({ name, status });
      const result = await data.save();
      res.json({
        success: true,
        code: 200,
        message: "todo created successfully ",
        data: result,
        error: false,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      code: 500,
      message: "Internal Server error",
      data: "",
      error: true,
    });
  }
};

//get todo controller

export const getTodoController = async (req, res) => {
  try {
    const data = await todoModel.find();
    if (data) {
      res.json({
        success: true,
        code: 404,
        message: "fetched data",
        data: data,
        error: false,
      });
    } else {
      res.json({
        success: false,
        code: 400,
        message: "user not exits ",
        data: data,
        error: true,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      code: 500,
      message: "Internal Server error",
      data: "",
      error: true,
    });
  }
};

//delete todo controller

export const deleteTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await todoModel.deleteOne({ _id: id });
    if (result) {
      res.json({
        success: true,
        code: 200,
        message: "data deleted successfully ",
        data: result,
        error: false,
      });
    } else {
      res.json({
        success: false,
        code: 400,
        message: "deleted unsuccessfully ",
        data: "",
        error: true,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      code: 500,
      message: "Internal Server error",
      data: "",
      error: true,
    });
  }
};

//updated todo controller
export const updateTodoController = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, status } = req.body;
    const result = await todoModel.updateOne(
      { _id: id },
      { $set: { name, status } },
    );
    if (result) {
      res.json({
        success: true,
        code: 200,
        message: "data updated successfully ",
        data: result,
        error: false,
      });
    } else {
      res.json({
        success: false,
        code: 400,
        message: "update unsuccessfully ",
        data: "",
        error: true,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      code: 500,
      message: "Internal Server error",
      data: "",
      error: true,
    });
  }
};
