import React, { useState } from "react";
import Header from "./Header";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useContext } from "react";
import { dataContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../redux/userSlice";

const Register = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  let { serverURL } = useContext(dataContext);
  let navigate = useNavigate()
  const dispatch = useDispatch()
  const isloading = useSelector((store)=> store.users.isloading)

  const handleSignup = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true))
    try {
      const response = await axios.post(
        serverURL + "/api/v1/auth/register",
        {
          fullname,
          email,
          password,
        },
        { withCredentials: true }
      );
      if(response.data.success){
        toast.success(response.data.message)
      }
      setFullname("")
      setEmail("")
      setPassword("")
      console.log(response)
      navigate("/login")
      
    } catch (error) {
      toast.error(error.response.data.message)
      console.log(error)
    } finally {
      dispatch(setLoading(false))
    }
  };

  return (
    <div
      className="w-[100vw] h-screen bg-center bg-cover relative"
      style={{
        backgroundImage:
          "url('https://hellopm.co/wp-content/uploads/2024/07/hipertextual-si-te-vas-netflix-no-olvides-descargar-mi-actividad-mi-lista-2019814675.webp')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-20">
        <Header />
        <div className="w-full h-full flex items-center justify-center md:mt-20">
          <form
            onSubmit={handleSignup}
            className="w-[400px] bg-black/85 p-8 rounded-lg text-white"
          >
            <h2 className="text-center font-semibold text-xl pb-10">Signup</h2>
            <input
              type="text"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="Fullname"
              className="w-full border border-gray-600 p-2 rounded outline-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full border border-gray-600 p-2 rounded my-4 outline-none"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border border-gray-600 p-2 rounded outline-none"
            />
            <button className="w-full p-2 bg-red-700 mt-6 rounded cursor-pointer">
              { isloading ? "Loading..." : "Signup"}
            </button>
            <p className="text-gray-400 text-center mt-2">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
