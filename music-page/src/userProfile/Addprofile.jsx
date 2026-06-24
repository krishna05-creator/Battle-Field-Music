import React, { useContext, useState } from 'react';
import toast from 'react-hot-toast';
import Languages from "./JSON/languages.json"
import states from "./JSON/states.json"
import cities from "./JSON/city.json"
import countries from "./JSON/countries.json"
import { AuthUserContext } from '../Context/AuthContextapi';
import { __DB } from '../backend/firebaseconfig';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const Addprofile = () => {
  let {authUser}=useContext(AuthUserContext)
  let [formData, setFormData] = useState({
    name: '',
    contact: '',
    gender: '',
    dob: '',
    age: '',
    language: '',
    country: '',
    state: '',
    city: '',
    address: '',
    role:"user"
  });
  let navigate=useNavigate();

  let handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let { displayName, photoURL, email, uid } = authUser;

      // Create payload correctly
      let payload = {
        ...formData,  // Use formData instead of userDetails
        displayName,
        photoURL,
        email,
        uid
      };

      // Step-1: Create document reference
      let user_profile_collection = doc(__DB, "user_details", uid);

      // Step-2: Set or store the data
      await setDoc(user_profile_collection, payload);  // Fixed function name

      navigate("/user/profile");  // Navigate to profile page
      toast.success('Profile added successfully!');
    } catch (error) {
      toast.error(error.message || "An error occurred.");
      console.log("Error while uploading:", error);
    }
  };

  return (
    <section className="w-[100%] h-[calc(100vh-10px)] flex flex-col justify-center items-center">
      <article className="w-[80%] bg-gray-900 p-6 rounded-lg shadow-lg">
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white">Add Profile</h1>
        </header>
        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-6">

          <div className="flex flex-col">
            <label htmlFor="name" className="text-gray-300 mb-2">
              Name:
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your name"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="contact" className="text-gray-300 mb-2">
              Contact Number:
            </label>
            <input
              type="tel"
              id="contact"
              name="contact"
              value={formData.contact}
              onChange={handleInputChange}
              placeholder="Enter your contact number"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="gender" className="text-gray-300 mb-2">
              Gender:
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label htmlFor="dob" className="text-gray-300 mb-2">
              Date of Birth:
            </label>
            <input
              type="date"
              id="dob"
              name="dob"
              value={formData.dob}
              onChange={handleInputChange}
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="age" className="text-gray-300 mb-2">
              Age:
            </label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              placeholder="Enter your age"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="language" className="text-gray-300 mb-2">
              Language:
            </label>
            <input
              type="text"
              id="language"
              name="language"
              value={formData.language}
              onChange={handleInputChange}
              placeholder="Enter your language"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              list="langList"
            />
            <datalist id="langList">
              {
            Languages.map((language,index) =>{
              return <option key={index}>{language}</option>
            })}
            </datalist>
          </div>

          <div className="flex flex-col">
            <label htmlFor="country" className="text-gray-300 mb-2">
              Country:
            </label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              placeholder="Enter your country"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              list='cList'
            />
             <datalist id="cList">
              {
            countries.map((country,index) =>{
              return <option key={index}>{country}</option>
            })}
            </datalist>
          </div>

          <div className="flex flex-col">
            <label htmlFor="state" className="text-gray-300 mb-2">
              State:
            </label>
            <input
              type="text"
              id="state"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              placeholder="Enter your state"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              list='stateList'
            />
            <datalist id="stateList">
              {
            states.map((state,index) =>{
              return <option key={index}>{state}</option>
            })}
            </datalist>
          </div>

          <div className="flex flex-col">
            <label htmlFor="city" className="text-gray-300 mb-2">
              City:
            </label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="Enter your city"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              list='cityList'
            />
            <datalist id="cityList">
              {
            cities.map((city,index) =>{
              return <option key={index}>{city}</option>
            })}
            </datalist>
          </div>

          <div className="flex flex-col col-span-3">
            <label htmlFor="address" className="text-gray-300 mb-2">
              Address:
            </label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Enter your address"
              className="py-2 px-4 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              required
            ></textarea>
          </div>

        
          <div className="col-span-3 flex justify-center">
            <button
              type="submit"
              className="py-2 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300"
            >
              Add Profile
            </button>
          </div>
        </form>
      </article>
    </section>
  );
};

export default Addprofile;