import { createBrowserRouter } from "react-router-dom";
import AuthRoutes from "./auth.routes";
import AppRoutes from "./app.routes";


export const router = createBrowserRouter([
    ...AuthRoutes,
    ...AppRoutes
]);