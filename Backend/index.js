import express from "express";
import dbConnect from "./dbConfig/db.js";
import router from "./router/router.js";
import cors from "cors";
const app = express();
app.use(express.json());
const PORT = 9000;
app.use(cors());
//database connection
dbConnect();
//router middleware
app.use("/api", router);
//server listen
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
