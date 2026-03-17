import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Register from "./components/Register";
import Login from "./components/Login";
import View from "./components/View";
import CreateTodo from "./components/CreateTodo";
import Edit from "./components/Edit";
function App() {
  return (
    <>
      <div className="container-fluid">
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/create" element={<CreateTodo />} />
            <Route path="/view" element={<View />} />
            <Route path="/edit" element={<Edit />} />
            <Route path="*" element={<>404 Page Not Found</>} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
