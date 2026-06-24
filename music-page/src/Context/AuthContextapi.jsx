import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react'
import { __AUTH } from '../backend/firebaseconfig';
import toast from 'react-hot-toast';
// step 1 create context api
export let AuthUserContext = createContext(null || {});

const AuthContextApi = ({children}) => {
    let [authUser, setauthUser] = useState(null || {});
    useEffect(() => {
        onAuthStateChanged(__AUTH, (userInfo) => {
           if(userInfo?.emailVerified===true){
            window.localStorage.setItem("UserToken",userInfo?.accessToken);
            setauthUser(userInfo)
           }
           else{
            setauthUser(null)
            window.localStorage.removeItem("UserToken")
           }
         })
    },[])
    // logout functionality
    let logout= async ()=>{
        try {
           await signOut(__AUTH);
           window.localStorage.removeItem("UserToken")
           toast.success("logout Successful")
           setTimeout(()=>{
            window.location.assign("/");
           },1000)
        } catch (error) {
            toast.error(error.code.slice(5));
        }
    }

    return (
        <AuthUserContext.Provider value={{authUser,logout}}>{children}</AuthUserContext.Provider>
    )
}

export default AuthContextApi