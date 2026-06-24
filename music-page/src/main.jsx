import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import '../global.css'
import { RouterProvider } from 'react-router-dom'
import myroutes from './routes/Routes'
import AuthContextapi from './Context/AuthContextapi'
import Fetchusercontext from './userProfile/Fetchusercontext'
import AudioplayerContext from './Context/AudioplayerContext'
ReactDOM.createRoot(document.getElementById("root")).render(
    <>
    <AuthContextapi>
    <Fetchusercontext>
        <AudioplayerContext>
        <RouterProvider router={myroutes}/>
        </AudioplayerContext>
        </Fetchusercontext>
        </AuthContextapi>
     

    </>
)  