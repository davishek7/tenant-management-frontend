import type { RouteObject } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import { authLayoutLoader } from "../loaders/auth.loader";
import Login from "../pages/auth/Login";
import { loginAction } from "../actions/login.action";
import Register from "../pages/auth/Register";
import { registerAction } from "../actions/register.action";


const AuthRoutes: RouteObject[] = [
    {
        path: "/auth",
        element: <AuthLayout />,
        loader: authLayoutLoader,
        children: [{
            path: "login",
            element: <Login />,
            action: loginAction
        },
        {
            path: "register",
            element: <Register />,
            action: registerAction
        }
        ]
    }]

export default AuthRoutes
