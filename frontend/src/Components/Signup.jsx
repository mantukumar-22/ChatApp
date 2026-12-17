
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from 'axios'
import toast from 'react-hot-toast'

const Signup = () => {

    const [user, setUser] = useState({
        name : "",
        email : "",
        password : "",
        gender : ""
    })
    const navigate = useNavigate();
    const handleCheckbox = (gender) => {
        setUser({...user, gender})
    }

    const onSubmitHandler = async(e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`http://localhost:4000/user/register`, user, {
                header : {
                    'Content-Type' : 'application/json'
                },
                withCredentials : true
            }) 
            if(res.data.success) {
                navigate('/Login');
                toast.success(res.data.message);

            }
        } catch(error) {
            toast.error(error.response.data.message);
            console.log(error)
        };
        
        setUser ({
            name : "",
            email : "",
            password : "",
            gender : ""
        })
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">

      <div className="w-full max-w-md p-6 rounded-xl shadow-lg bg-gray-800 text-white">

        <h1 className="text-3xl font-bold text-center mb-6">
          Sign Up
        </h1>

        <form onSubmit={onSubmitHandler}  className="space-y-4" >

          <div>
            <label className="label">
              <span className="label-text text-white">Full Name</span>
            </label>
            <input
                value={user.name}
                onChange={(e) => setUser({...user, name : e.target.value})}
              type="text"
              placeholder="Enter your full name"
              className="input input-bordered w-full bg-gray-700"
            />
          </div>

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

          <div>
            <p className="mb-2 text-sm">Gender</p>

            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input
                    checked={user.gender === "male"}
                    onChange={() => handleCheckbox("male")}
                  type="radio"
                  name="gender"
                  value="male"
                  className="radio radio-primary"
                />
                Male
              </label>

              <label className="flex items-center gap-2">
                <input
                    checked={user.gender === "female"}
                    onChange={() => handleCheckbox("female")}
                  type="radio"
                  name="gender"
                  value="female"
                  className="radio radio-primary"
                />
                Female
              </label>
            </div>
          </div>

          <div className="text-sm">
            Already have an account?
            <Link to="/login" className="text-blue-400 ml-2 hover:underline">
              Login
            </Link>
          </div>

          <button type="submit" className="btn btn-primary w-full">
            Sign Up
          </button>

        </form>
      </div>
    </div>
  );
};

export default Signup;
