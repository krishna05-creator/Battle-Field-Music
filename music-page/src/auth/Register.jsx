import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { IoEye } from "react-icons/io5";
import { IoEyeOffSharp } from "react-icons/io5";
import { __AUTH, __DB } from '../backend/firebaseconfig';
import { NavLink, useNavigate } from 'react-router-dom';
import Spinner from '../helper/Spinner';

const Register = () => {
  let navigate = useNavigate();
  let [userData, setuserUata] = useState({
    username: "",
    email: "",
    password: "",
    ConfirmPassword: ""
  })
  let [isLoading,setisLoading]=useState(false)
  // destructuring of user data
  let { username,
    email,
    password,
    ConfirmPassword } = userData;
    let handleInputChange =(e)=>{
      let  name = e.target.name
      let value = e.target.value
      setuserUata({...userData,[name]:value})
      
    }
    let handleSubmit = async (e) => {
      e.preventDefault();
      setisLoading(true);
      try {
        if(password==ConfirmPassword){
           // create the user with email and password
       let registeredUser =  await createUserWithEmailAndPassword(__AUTH,email,password)
       console.log(registeredUser)
       toast.success("User has been registered successfully");
       sendEmailVerification(registeredUser.user);
       toast.success(`the verification mail has been sent to ${userData.email}`)
       navigate("/auth/login")
       //update profile name and image
       updateProfile(registeredUser.user,{
        displayName:username,
        photoURL:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALgAAACUCAMAAAAXgxO4AAAAM1BMVEXh4eGjo6OgoKDk5OStra3e3t6oqKjGxsbU1NTa2tq0tLTPz8+dnZ3BwcGxsbHLy8u6urrTVl5lAAAEUUlEQVR4nO2c25KkIAxAhXBVQP7/axe17263wIDEKs7DVM/UPJxKBYSY9DB0Op1Opx4AMPDA+uEqBFUtvXMs4JyXeriIvPLCUEpuUGqEV62djtGSGUM+MIaFuCMGuHTPWL9CqZMcbcKAcuS/2qs6cQqnOYD8Jn1HYlylwMddbu9yfcSXLqDHr1nyki+jxmbOWYR3MGe8tekbMMTEe4v5gCnm3Ed6B3OPKeaH+8krsrXtEyWiAx5CLvAcAGIT/GY+tva9AdPhBv6OmZCsT5HmTYhobbwCc1KiLNAZRcjHVG9CMGQ5qORMCbmC4KAINjlTQq7Y9uI8bS+8iY/tH5865eHzEBftb3JTRoqHJJ9ae6cdU560P7DkrM1ldbb2HuIPtG/ivrV34gHrId7+EdTFu3gkl12cl90OZZ54+wfQVR/5oONKWB8BZ+1LcZc91oJN9yYEwUXisle3kCvp4ggyJaMehKcilHp5ozgKQgPMqSU4HPWggEsrerrWvg900saC4Ib/4KqF/eu+Sol96YbvtdswxL4ubO25Q8dsLdQhWph3tD8W9wi9Q57L/7d8PMJNLbb8vgGK/XiGGobnNeEeKf7fsUKJwLR97wFtGfl0D78y2/6u9hsAPltHDaVLwi8/DXV25hhbbD4BztVsR8aEYGy0s+L42mu+sYquDZP3XzqdTqfT6XQ6nc45wMbHR9wESa7VNEvrb1g5T0pzxPar87Re2bYqysbyeb3CTUjt+WQdMd9LQuHWTJydEJWEtkA7Y8xh8ZCGf3Jb6BFYK+kF+V18e488EV6qtu4wKOu+1K5+yhPhrGp2/YdhdruqVQJubqOufERW/4y7MafPS4Ke/B9i/XQnfjqxqBhyZCyhvamPp2UMqGLaN/VTeimWabyC2qv6CbN7wOeS0X6ok7lyRVfntRlGqFd9rwVTTudYpDmr18QCcy3rjWrdIHlNnfHUav/MandLo4b58Qx4CWTxbAF1hjch5Z9FOeM+6RTvM4Na+/fO3JcNeU47Zx6FB4Nr74RPyu6JPK1B70/irmQhIK+7PY+iPfGn7OF3SvaHnJfihZO88unqnbmgeNY8QR5lpxDyRjiyvAuPfdQ+ij8pfSgHm9yXn4OpMPVxxjOoSmv5CWkeEryCOCR9i0qWd6UpG5jqmlNR7Z4//a08e+Bt6g3uhXtnvbpKhfvmGeZ1vevlecX8vjPVKXrWH0ytUT+sWTd8QZU2pye1xEPmSPtXb3/a2zeQ5ZYoFXW3kw/zqdTNgo4nz3YejaBEalN5eldC3FdKHoW7zeTEzP6yp1PCSl6LUwAtWW7CUMpkw0EV0FbknBipEc3na7hkqerUsPPX5B4YVErPytKr0q5V5R0IyT7GdAkt3UFjSG0c2gtBRUnP6O9mMsq8VOi+jBwGroO8E3TXf7P8RbggrTmSHPkEhqVdchkXe/Vex8Y0B6TST7amVM51YPuWfWzZ0el0Op32/AMCHTFFLOotvAAAAABJRU5ErkJggg=="
       })

        }
        else{
          toast.error("password does not match")
          setuserUata({
            password:"",
            ConfirmPassword:""
          })
        }
       
      } catch (error) {
        toast.error(error.code.slice(5))
        
      }
      setisLoading(false)
      
    };

    let[showPassword1,setshowPassword1]=useState(false)
    let handleToggle1=()=>{
      setshowPassword1(!showPassword1)
    }
    let[showPassword2,setshowPassword2]=useState(false)
    let handleToggle2=()=>{
      setshowPassword2(!showPassword2)
    }
    



  return (
    <section className='text-white w-[100vw] flex justify-center h-[90vh] items-center '>
      <article className='w-[30%] bg-gray-600 p-5  rounded-xl' >
        <header className='text-center text-3xl font-bold py-3 '>
          <h1>
            Register
          </h1>
        </header>
        <form onSubmit={handleSubmit}>
          <div className='flex flex-col mb-1 p-3'>
            <label htmlFor="username" className='text-center font-semibold text-lg mb-2'>Username</label>
            <input type="text" id='username' placeholder='Enter your name' className='outline-none border border-gray-500 p-2 rounded-lg'
             name='username' value={username} onChange={handleInputChange}/>
          </div>
          <div className='flex flex-col mb-1 p-3'>
            <label htmlFor="email" className='text-center font-semibold text-lg mb-2'>email</label>
            <input type="email" placeholder='Enter Your email' id='email' className='outline-none border border-gray-500 p-2 rounded-lg'  name='email' value={email} onChange={handleInputChange}/>
          </div>
          <div className='flex flex-col mb-1 p-3 relative ' >
            <label htmlFor="password" className='text-center font-semibold text-lg mb-2'>Password</label>
            <input type={showPassword1?"text":"password"}  id='password' placeholder='Enter Your Password' className='outline-none border border-gray-500 p-2 rounded-lg' name='password' value={password} onChange={handleInputChange} />
            <span className=' absolute bottom-[25px] right-[20px] cursor-pointer text lg: 'onClick={handleToggle1} >
            {showPassword1?<IoEye />:<IoEyeOffSharp />}

            </span>

          </div>
          <div className='flex flex-col mb-1 p-3 relative'>
            <label htmlFor="ConfirmPassword" className='text-center font-semibold text-lg mb-2'>Confirm Password</label>
            <input type={showPassword2?"text":"password"} placeholder='Confirm Your Password' id='ConfirmPassword' className='outline-none border border-gray-500 p-2 rounded-lg' name='ConfirmPassword' value={ConfirmPassword} onChange={handleInputChange} />
            <span className=' absolute bottom-[25px] right-[20px] cursor-pointer text lg: ' onClick={handleToggle2}>
            {showPassword2?<IoEye />:<IoEyeOffSharp />}

            </span>
          </div>
          <div className='flex flex-col mb-1 p-3'>
            <button className=' bg-blue-600 py-2 text-lg rounded-lg cursor-pointer font-semibold hover:bg-blue-700 ' > Register </button>
            </div>
            <div className='flex justify-center items-center '>
              <NavLink to={"/auth/login"} className="hover:text-blue-600 " >Already Have an Account?  </NavLink>
            </div>

        </form>
      </article>
      {isLoading && (<section className='w-[100%] h-[100vh] bg-black/50 fixed top-0'> <Spinner /> </section>)}
    </section>
  )
}

export default Register