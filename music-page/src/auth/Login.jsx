import React, { useState } from 'react'
import { Navigate, NavLink, useNavigate } from 'react-router-dom'
import { FaUser } from 'react-icons/fa'
import { IoEye } from "react-icons/io5";
import { IoEyeOffSharp } from "react-icons/io5";
import { signInWithEmailAndPassword } from 'firebase/auth';
import { __AUTH } from '../backend/firebaseconfig';
import toast from 'react-hot-toast';
import Spinner from '../helper/Spinner';
const Login = () => {
  let navigate = useNavigate();
  let [userData, setuserUata] = useState({
    email: "",
    password: ""
  })
  let [isLoading, setisLoading] = useState(false)
  let [showPassword3, setshowPassword3] = useState(false);
  let togglePassword = () => {
    setshowPassword3(!showPassword3)
  }
  let handleInputChange = (e) => {
    let name = e.target.name
    let value = e.target.value
    setuserUata({ ...userData, [name]: value })

  }
  let handleSubmit = async (e) => {
    e.preventDefault();
    setisLoading(true);
    try {
      let loggedInUser = await signInWithEmailAndPassword(__AUTH, email, password);
      if (loggedInUser.user.emailVerified == true) {
        toast.success("user has been logged in");
        navigate("/")
      }
      else {
        toast.error("email not yet verified")
      }
    } catch (error) {
      toast.error(error.code.slice(5))

    }
  }

  let { email, password } = userData;
  return (
    <div>
      <section className="text-white w-[100vw] min-h-[90vh] flex justify-center items-center">
        <article className="w-[30%] bg-gray-700 p-5 rounded-xl">
          <header className="text-center text-3xl font-bold py-3">
            <h1>Login</h1>
          </header>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col mb-1 p-3 relative">
              <label htmlFor="email" className="font-semibold text-lg mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className="outline-none border border-gray-500 p-2 rounded-lg"
                name="email"
                value={email}
                onChange={handleInputChange}
              />
              <span className="absolute bottom-[25px] right-[20px] text-lg cursor-pointer">
                <FaUser />
              </span>
            </div>
            <div className="flex flex-col mb-1 p-3 relative">
              <label htmlFor="password" className="font-semibold text-lg mb-1">
                Password
              </label>
              <input
                type={showPassword3 ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                className="outline-none border border-gray-500 p-2 rounded-lg"
                name="password"
                value={password}
                onChange={handleInputChange}
              />
              <span
                onClick={togglePassword}
                className="absolute bottom-[25px] right-[20px] cursor-pointer text-lg"
              >
                {showPassword3 ? <IoEye /> : <IoEyeOffSharp />}
              </span>
            </div>
            <div className="flex flex-col mb-1 p-3">
              <button className="bg-blue-600 py-2 text-lg rounded-lg cursor-pointer font-semibold hover:bg-blue-700">
                Login
              </button>
            </div>
            <div className="flex justify-center items-center">
              <NavLink
                to={"/auth/register"}
                className={"hover:text-blue-500 hover:underline"}
              >
                Don't have an account?
              </NavLink>
            </div>
            <div className="flex justify-center items-center">
              <NavLink
                to={"/auth/resetpassword"}
                className={"hover:text-blue-500 hover:underline"}
              >
                Forget Password?
              </NavLink>
            </div>
          </form>
        </article>
        {isLoading && (<section className='w-[100%] h-[100vh] bg-black/50 fixed top-0'> <Spinner /> </section>)}
        </section>
    </div>

  )
}

export default Login
