import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import WithAuth from "../HOC/WithAuth";
const Edit = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { _id, name, status } = location.state;

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setValue("name", name);
    setValue("status", status);
  }, []);

  const schema = yup.object().shape({
    name: yup.string().required().min(3).max(18),
    status: yup.string().required(),
  });

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const handleEditTodo = async (data) => {
    const token = JSON.parse(localStorage.getItem("token"));
    setLoading(true);
    const res = await axios.put(
      `http://localhost:9000/api/update-todo/${_id}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (res.data.success == true) {
      Swal.fire({
        title: "Updated todos",
        text: res?.data?.message,
        icon: "success",
      });
      navigate("/view");
    } else {
      Swal.fire({
        title: "Updated todos",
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
        <div className="col-sm-10 border py-3 mx-auto">
          <div className="row">
            <div className="col-sm-6">
              <img
                className="img-fluid"
                style={{ height: "400px" }}
                src="public/login.jpg"
                alt=""
              />
            </div>
            <div className="col-sm-6 p-4 px-5">
              <form onSubmit={handleSubmit(handleEditTodo)}>
                <h1 className="mt-5 text-center mb-4">Update Todos</h1>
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
                  value="Update"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WithAuth(Edit) ;
