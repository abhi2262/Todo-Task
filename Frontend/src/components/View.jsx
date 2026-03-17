import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import WithAuth from "../HOC/WithAuth";
const View = () => {
  const nav = useNavigate();
  const [data, setData] = useState();
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const token = JSON.parse(localStorage.getItem("token"));
    const res = await axios.get("http://localhost:9000/api/get-todo", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setData(res.data.data);
  };

  const handleDelete = async (id) => {
    const token = JSON.parse(localStorage.getItem("token"));
    const res = await axios.delete(`http://localhost:9000/api/del-todo/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const isValid = confirm("Are you Sure !");
    if (isValid) {
      if (res.data.success == true) {
        Swal.fire({
          title: "Delete Todo",
          text: res.data.message,
          icon: "success",
        });
      } else {
        Swal.fire({
          title: "Delete Todo",
          text: res.data.message,
          icon: "error",
        });
      }
      fetchData();
    }
  };

  const handleUpdate = (item) => {
    nav("/edit", {
      state: item,
    });
  };
  return (
    <>
      <div className="row mt-3">
        <div className="col-sm-8 mx-auto">
          <table className="table text-center">
            <thead className="table table-primary">
              <tr>
                <th>Sr.No</th>
                <th>Name</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((item, index) => {
                return (
                  <tr key={index}>
                    <td>{index+1}</td>
                    <td>{item.name}</td>
                    <td>{item.status}</td>
                    <td>
                      <button
                        onClick={() => {
                          handleDelete(item._id);
                        }}
                        className="btn btn-danger me-3"
                      >
                        Del
                      </button>
                      <button
                        onClick={() => handleUpdate(item)}
                        className="btn btn-warning text-light"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default WithAuth(View);
