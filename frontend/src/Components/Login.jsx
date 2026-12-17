

import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from 'axios';
import toast from 'react-hot-toast'

const Login = () => {
  const [user, setUser] = useState({
        email : "",
        password : ""
    })
    const navigate = useNavigate();

    const onsubmitHandler = async(e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`http://localhost:4000/user/login`, user, {
                header : {
                    'Content-Type' : 'application/json'
                },
                withCredentials : true
            }) 
            if(res.data.success) {
                navigate('/');
                toast.success(res.data.message);

            }
        } catch(error) {
            toast.error(error.response.data.message);
            console.log(error)
        };
        setUser ({
            email : "",
            password : ""
        })
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">

      <div className="w-full max-w-md p-6 rounded-xl shadow-lg bg-gray-800 text-white">

        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <form onSubmit={onsubmitHandler} className="space-y-4">

          <div>
            <label className="label">
              <span className="label-text text-white">Email</span>
            </label>
            <input
               value={user.email}
                onChange={(e) => setUser({...user, email : e.target.value})}
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full bg-gray-700"
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text text-white">Password</span>
            </label>
            <input
               value={user.password}
                onChange={(e) => setUser({...user, password : e.target.value})}
              type="password"
              placeholder="Enter your password"
              className="input input-bordered w-full bg-gray-700"
            />
          </div>

          <div className="text-sm">
            Don't have an account?
            <Link to="/SignUp" className="text-blue-400 ml-2 hover:underline">
              Sign Up
            </Link>
          </div>

          <button type="submit" className="btn btn-primary w-full">
            Login
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;