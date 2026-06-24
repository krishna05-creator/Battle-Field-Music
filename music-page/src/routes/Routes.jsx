import { createBrowserRouter } from "react-router-dom";
import NavbarContainer from "../components/Navblock/NavbarContainer";
import Layout from "../layout/Layout";
import Register from "../auth/Register";
import Login from "../auth/Login";
import Home from "../auth/Home"
import ResetPassword from "../auth/ResetPassword";
import MyProfile from "../userProfile/myProfile";
import ProfileSidebar from "../userProfile/ProfileSidebar";
import ProfileContainer from "../userProfile/ProfileContainer";
import Myaccount from "../userProfile/Myaccount";
import Addprofile from "../userProfile/Addprofile";
import Changepassword from "../userProfile/Changepassword";
import Uploadprofile from "../userProfile/Uploadprofile";
import Deleteaccount from "../userProfile/Deleteaccount";
import Admin from "../userProfile/Admin";
import CreateAlbum from "../userProfile/CreateAlbum";
import AdminContainer from "../userProfile/AdminContainer";
import AlbumLandingcontainer from "../Album Landing/AlbumLandingcontainer";
import PopularAlbums from "../Album Landing/PopularAlbums";
import AlbumDetails from "../Album Landing/AlbumDetails";


let myroutes = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children:[
            {
                path:"/",
                element:<AlbumLandingcontainer/>,
                children:[
                    {
                        index:true,
                        element:<PopularAlbums/>

                    },
                    {
                        path:"album-details/:title",
                        element:<AlbumDetails/>
                    }
                ]
            },
            {
                path: "/home",
                element: <AlbumLandingcontainer/>
            },
            {
                path: "/auth/login",
                element: <Login/>
            },
            {
                path: "/auth/register",
                element: <Register/>
            },
            {
              path:"/auth/resetpassword",
              element:<ResetPassword/>
            },
            // {
            //     path:"/user/profile",
            //     element:<ProfileSidebar/>

            // },
            {
                path:"/admin/profile",
                element:<AdminContainer/>,
                children:[
                    {
                        path:"album",
                        element:<CreateAlbum/>,
                    },]
            },
            // {
            //     path:"/admin/profile/album",
            //     element:<CreateAlbum/>
            // },
            {
                path:"/user/profile/",
                element:<ProfileContainer/>,
                children:[
                    {
                        path:"",
                        element:<Myaccount/>,
                    },
                    {
                        path:"add-profile",
                        element:<Addprofile/>,
                    },
                    {
                        path:"change-password",
                        element:<Changepassword/>
                    },
                    {
                        path:"upload-profile-picture",
                        element:<Uploadprofile/>
                    },
                    {
                        path:"delete-account",
                        element:<Deleteaccount/>
                    }
                ]
            },
            {
                path: "*",
                element: <h1>404 Page not Found</h1>
            }
        ]
    },

]
)
export default myroutes;