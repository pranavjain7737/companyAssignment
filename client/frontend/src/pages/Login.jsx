
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email:"",
    password:""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = async(e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem("token", res.data.token);

      toast.success("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (

    <div className="min-h-screen bg-[#020617] flex items-center justify-center relative overflow-hidden">

      <div className="absolute w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-3xl top-[-100px] left-[-100px]" />

      <div className="absolute w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

      <div className="relative z-10 w-full max-w-md mx-4">

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-3xl p-8">

          <div className="mb-8">

            <h1 className="text-5xl font-bold text-white mb-3">
              Welcome
              <span className="text-cyan-400"> Back</span>
            </h1>

            <p className="text-slate-400 text-lg">
              Login to continue building forms
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>

              <label className="text-slate-300 text-sm block mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 text-white px-5 py-4 rounded-2xl outline-none focus:border-cyan-500 transition-all"
              />

            </div>

            <div>

              <label className="text-slate-300 text-sm block mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 text-white px-5 py-4 rounded-2xl outline-none focus:border-cyan-500 transition-all"
              />

            </div>

            <button
              className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 py-4 rounded-2xl text-lg font-semibold text-white shadow-lg shadow-cyan-500/20 hover:scale-[1.02]"
            >
              Login
            </button>

          </form>

          <p className="text-center text-slate-400 mt-8">
            Don't have an account?{" "}

            <Link
              to="/"
              className="text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>
  )
};

export default Login;