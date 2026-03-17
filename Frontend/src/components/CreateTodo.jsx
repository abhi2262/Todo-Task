import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import WithAuth from "../HOC/WithAuth";
const CreateTodo = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const schema = yup.object().shape({
    name: yup.string().required().min(3).max(18),
    status: yup.string().required(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const handleTodoCreate = async (data) => {
    const token = JSON.parse(localStorage.getItem("token"));
    setLoading(true);
    const res = await axios.post(
      "http://localhost:9000/api/create-todo",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (res.data.success == true) {
      Swal.fire({
        title: "Create todos",
        text: res?.data?.message,
        icon: "success",
      });
      navigate("/view");
    } else {
      Swal.fire({
        title: "Create todos",
        text: res?.data?.message,
        icon: "error",
      });
    }
    setLoading(false);
  };
  return (
    <>
      {loading && <p>Loading.......</p>}
      <div className="row">
        <div className="col-sm-10 border mt-5 py-3 mx-auto">
          <div className="row">
            <div className="col-sm-6">
              <img
                className="img-fluid"
                style={{ height: "400px" }}
                src="public/todolist.jpg"
                alt=""
              />
            </div>
            <div className="col-sm-6 p-4  px-5">
              <form onSubmit={handleSubmit(handleTodoCreate)}>
                <h1 className="mt-5 text-center text-primary mb-4">Create <span style={{color:"orange"}}>Todos</span></h1>
                <input
                  {...register("name")}
                  type="text"
                  className="form-control mb-3"
                  placeholder="Enter your tasks"
                />
                {errors?.name && (
                  <p className="text-danger">{errors?.name?.message}</p>
                )}
                <input
                  {...register("status")}
                  type="text"
                  className="form-control mb-3"
                  placeholder="Enter your task status"
                />
                {errors?.status && (
                  <p className="text-danger">{errors?.status?.message}</p>
                )}
                <input
                  type="submit"
                  className="form-control btn btn-primary"
                  value="Create"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WithAuth(CreateTodo);