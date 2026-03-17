import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const schema = yup.object().shape({
    name: yup.string().required().min(3).max(18),
    email: yup.string().required().email(),
    password: yup.string().required().min(8).max(18),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const handleRegister = async (data) => {
    setLoading(true);
    const res = await axios.post("http://localhost:9000/api/register", data);
    if (res?.data?.success == true) {
      Swal.fire({
        title: "Register",
        text: res?.data?.message,
        icon: "success",
      });
      navigate("/");
    } else { 
      Swal.fire({
        title: "Register",
        text: res?.data?.message,
        icon: "error",
      });
    }
    setLoading(false);
  };
  return (
    <>
    {loading && <p>loading.........</p>}
      <div className="row">
        <div className="col-sm-10 border py-3 mx-auto mt-5">
          <div className="row">
            <div className="col-sm-6 text-center">
              <img
                className="img-fluid"
                style={{ height: "400px" }}
                src="public/reg.jpg"
                alt=""
              />
            </div>
            <div className="col-sm-6 p-4 px-5">
              <form onSubmit={handleSubmit(handleRegister)}>
                <h1 className="mt-5 text-center text-primary mb-4">Registration <span style={{color:"orange"}}>Form</span></h1>
                <input {...register("name")}  type="text" className="form-control mb-3"placeholder="Enter your Name"/>
                {errors?.name && (<p className="text-danger">{errors?.name?.message}</p>)}
                <input {...register("email")} type="email" className="form-control mb-3" placeholder="Enter your Email"/>
                {errors?.email && (
                  <p className="text-danger">{errors?.email?.message}</p>
                )}
                <input
                  {...register("password")}
                  type="password"
                  className="form-control mb-3"
                  placeholder="Enter your password"
                />
                {errors?.password && (
                  <p className="text-danger">{errors?.password?.message}</p>
                )}
                <input
                  type="submit"
                  className="form-control btn btn-primary"
                  value="Register"
                />
              </form>
              <p className="pt-3 text-center">
                Already have you an account <Link to="/" > Login Here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
